// scripts/afterPack.js
// Ad-hoc signs all binaries in the app bundle after packaging.
// Required for macOS 26+ which enforces Team ID consistency across all loaded binaries.
const { execFileSync } = require('child_process')
const path = require('path')
const fs = require('fs')

exports.default = async function afterPack(context) {
  if (process.platform !== 'darwin') return

  const appPath = path.join(
    context.appOutDir,
    `${context.packager.appInfo.productFilename}.app`
  )

  console.log('\n[afterPack] Ad-hoc signing:', appPath)

  // Collect all real files (not symlinks) that are Mach-O binaries
  const binaries = []
  function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name)
      const stat = fs.lstatSync(full)
      if (stat.isSymbolicLink()) continue
      if (stat.isDirectory()) {
        walk(full)
      } else if (stat.isFile()) {
        try {
          const buf = Buffer.alloc(4)
          const fd = fs.openSync(full, 'r')
          fs.readSync(fd, buf, 0, 4, 0)
          fs.closeSync(fd)
          const magic = buf.readUInt32BE(0)
          // Mach-O magic numbers
          if (magic === 0xcafebabe || magic === 0xcefaedfe || magic === 0xcffaedfe ||
              magic === 0xfeedface || magic === 0xfeedfacf) {
            binaries.push(full)
          }
        } catch (_) {}
      }
    }
  }

  walk(appPath)

  console.log(`[afterPack] Found ${binaries.length} Mach-O binaries, signing...`)
  for (const bin of binaries) {
    try {
      execFileSync('codesign', ['--force', '--sign', '-', bin])
    } catch (e) {
      console.warn('[afterPack] Warning:', bin, e.message)
    }
  }

  // Sign framework bundles
  const frameworksDir = path.join(appPath, 'Contents', 'Frameworks')
  if (fs.existsSync(frameworksDir)) {
    for (const name of fs.readdirSync(frameworksDir)) {
      if (!name.endsWith('.framework') && !name.endsWith('.app')) continue
      const fwPath = path.join(frameworksDir, name)
      try {
        execFileSync('codesign', ['--force', '--sign', '-', fwPath])
        console.log('[afterPack] Signed framework:', name)
      } catch (e) {
        console.warn('[afterPack] Warning signing framework:', name, e.message)
      }
    }
  }

  // Final: sign the whole app bundle
  execFileSync('codesign', ['--force', '--deep', '--sign', '-', appPath])
  console.log('[afterPack] Done — app bundle signed with ad-hoc identity.\n')
}

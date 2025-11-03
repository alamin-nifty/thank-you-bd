#!/usr/bin/env node

/**
 * Production Build Script for Thank You BD
 * This script helps automate the production build and deployment process
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

// Colors for console output
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

function log(message, color = "reset") {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  log(`\n${step}. ${message}`, "cyan");
}

function logSuccess(message) {
  log(`✅ ${message}`, "green");
}

function logError(message) {
  log(`❌ ${message}`, "red");
}

function logWarning(message) {
  log(`⚠️  ${message}`, "yellow");
}

function logInfo(message) {
  log(`ℹ️  ${message}`, "blue");
}

// Check if required files exist
function checkRequiredFiles() {
  logStep(1, "Checking required files...");

  const requiredFiles = [
    "app.json",
    "package.json",
    "eas.json",
    "assets/images/icon.png",
    "assets/images/adaptive-icon.png",
    "assets/images/splash-icon.png",
    "docs/privacy-policy.md",
    "docs/terms-of-service.md",
  ];

  const missingFiles = [];

  requiredFiles.forEach((file) => {
    if (!fs.existsSync(file)) {
      missingFiles.push(file);
    }
  });

  if (missingFiles.length > 0) {
    logError("Missing required files:");
    missingFiles.forEach((file) => logError(`  - ${file}`));
    return false;
  }

  logSuccess("All required files found");
  return true;
}

// Check app configuration
function checkAppConfig() {
  logStep(2, "Checking app configuration...");

  try {
    const appConfig = JSON.parse(fs.readFileSync("app.json", "utf8"));
    const packageConfig = JSON.parse(fs.readFileSync("package.json", "utf8"));

    // Check version consistency
    if (appConfig.expo.version !== packageConfig.version) {
      logWarning("Version mismatch between app.json and package.json");
      logInfo(`app.json version: ${appConfig.expo.version}`);
      logInfo(`package.json version: ${packageConfig.version}`);
    }

    // Check Android configuration
    if (!appConfig.expo.android) {
      logError("Android configuration missing in app.json");
      return false;
    }

    if (!appConfig.expo.android.package) {
      logError("Android package name missing in app.json");
      return false;
    }

    if (!appConfig.expo.android.versionCode) {
      logWarning("Android versionCode missing in app.json");
    }

    logSuccess("App configuration looks good");
    return true;
  } catch (error) {
    logError(`Error reading configuration: ${error.message}`);
    return false;
  }
}

// Check EAS configuration
function checkEASConfig() {
  logStep(3, "Checking EAS configuration...");

  try {
    const easConfig = JSON.parse(fs.readFileSync("eas.json", "utf8"));

    if (!easConfig.build || !easConfig.build.production) {
      logError("Production build configuration missing in eas.json");
      return false;
    }

    logSuccess("EAS configuration looks good");
    return true;
  } catch (error) {
    logError(`Error reading EAS configuration: ${error.message}`);
    return false;
  }
}

// Check dependencies
function checkDependencies() {
  logStep(4, "Checking dependencies...");

  try {
    const packageConfig = JSON.parse(fs.readFileSync("package.json", "utf8"));

    // Check for required dependencies
    const requiredDeps = ["expo", "react-native", "expo-router", "eas-cli"];

    const missingDeps = [];

    requiredDeps.forEach((dep) => {
      if (
        !packageConfig.dependencies[dep] &&
        !packageConfig.devDependencies[dep]
      ) {
        missingDeps.push(dep);
      }
    });

    if (missingDeps.length > 0) {
      logError("Missing required dependencies:");
      missingDeps.forEach((dep) => logError(`  - ${dep}`));
      return false;
    }

    logSuccess("All required dependencies found");
    return true;
  } catch (error) {
    logError(`Error checking dependencies: ${error.message}`);
    return false;
  }
}

// Install dependencies
function installDependencies() {
  logStep(5, "Installing dependencies...");

  try {
    execSync("npm install", { stdio: "inherit" });
    logSuccess("Dependencies installed successfully");
    return true;
  } catch (error) {
    logError("Failed to install dependencies");
    return false;
  }
}

// Run linting
function runLinting() {
  logStep(6, "Running linting...");

  try {
    execSync("npm run lint", { stdio: "inherit" });
    logSuccess("Linting passed");
    return true;
  } catch (error) {
    logWarning("Linting failed, but continuing with build");
    return true; // Continue even if linting fails
  }
}

// Build for production
function buildProduction() {
  logStep(7, "Building for production...");

  try {
    logInfo("This may take several minutes...");
    execSync("eas build --platform android --profile production", {
      stdio: "inherit",
    });
    logSuccess("Production build completed successfully");
    return true;
  } catch (error) {
    logError("Production build failed");
    return false;
  }
}

// Generate deployment summary
function generateDeploymentSummary() {
  logStep(8, "Generating deployment summary...");

  const summary = `
# Production Deployment Summary

## Build Information
- **App Name**: Thank You BD
- **Version**: ${JSON.parse(fs.readFileSync("package.json", "utf8")).version}
- **Platform**: Android
- **Build Type**: Production (AAB)

## Next Steps
1. **Google Play Console Setup**
   - Create Google Play Console account
   - Pay $25 registration fee
   - Create new app listing

2. **Upload Assets**
   - Upload the generated AAB file
   - Add app screenshots
   - Create feature graphic
   - Write app description

3. **Legal Documents**
   - Privacy Policy: docs/privacy-policy.md
   - Terms of Service: docs/terms-of-service.md

4. **Store Listing**
   - Complete content rating questionnaire
   - Fill out store listing information
   - Set pricing and distribution

5. **Submit for Review**
   - Submit app for Google review
   - Monitor review status
   - Address any issues

## Important Files
- **App Bundle**: Generated by EAS build
- **Privacy Policy**: docs/privacy-policy.md
- **Terms of Service**: docs/terms-of-service.md
- **Store Assets**: store-assets/
- **Production Checklist**: PRODUCTION_CHECKLIST.md

## Contact Information
- **Support Email**: support@thankyoubd.com
- **Privacy Email**: privacy@thankyoubd.com

## Notes
- Review time: 1-7 days
- Monitor app performance after launch
- Respond to user reviews promptly
- Plan regular updates

---
Generated on: ${new Date().toISOString()}
`;

  fs.writeFileSync("DEPLOYMENT_SUMMARY.md", summary);
  logSuccess("Deployment summary generated: DEPLOYMENT_SUMMARY.md");
}

// Main execution
function main() {
  log("🚀 Thank You BD - Production Build Script", "bright");
  log("==========================================", "bright");

  const checks = [
    checkRequiredFiles,
    checkAppConfig,
    checkEASConfig,
    checkDependencies,
  ];

  // Run all checks
  for (const check of checks) {
    if (!check()) {
      logError(
        "Pre-build checks failed. Please fix the issues above and try again."
      );
      process.exit(1);
    }
  }

  // Install dependencies
  if (!installDependencies()) {
    logError("Failed to install dependencies");
    process.exit(1);
  }

  // Run linting
  runLinting();

  // Build for production
  if (!buildProduction()) {
    logError("Production build failed");
    process.exit(1);
  }

  // Generate summary
  generateDeploymentSummary();

  log("\n🎉 Production build completed successfully!", "green");
  log("\nNext steps:", "cyan");
  log("1. Check the generated DEPLOYMENT_SUMMARY.md file", "blue");
  log("2. Follow the Google Play Console setup guide", "blue");
  log("3. Upload your app to the Google Play Store", "blue");
  log("4. Monitor the review process", "blue");

  log("\nGood luck with your app launch! 🚀", "bright");
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = {
  checkRequiredFiles,
  checkAppConfig,
  checkEASConfig,
  checkDependencies,
  installDependencies,
  runLinting,
  buildProduction,
  generateDeploymentSummary,
};

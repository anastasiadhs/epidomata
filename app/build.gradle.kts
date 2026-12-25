plugins { id("com.android.application") }

android {
    namespace = "gr.epidomata.guide"
    compileSdk = 34
    defaultConfig {
        applicationId = "gr.epidomata.guide"
        minSdk = 26
        targetSdk = 34
        versionCode = 3
        versionName = "1.2"
    }
    // The key lives outside the repository, see .github/workflows/publish.yml.
    val store = System.getenv("APP_KEYSTORE")
    if (store != null) signingConfigs { create("release") { storeFile = file(store); storePassword = System.getenv("APP_KEYSTORE_PASS"); keyAlias = "epidomata"; keyPassword = System.getenv("APP_KEYSTORE_PASS") } }
    buildTypes { release { isMinifyEnabled = false; if (store != null) signingConfig = signingConfigs.getByName("release") } }
    buildFeatures { buildConfig = true }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.webkit:webkit:1.11.0")
    implementation("androidx.work:work-runtime:2.9.1")
    implementation("androidx.browser:browser:1.8.0")
}

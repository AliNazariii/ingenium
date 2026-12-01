import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',testMatch:'**/*.spec.mjs',use:{baseURL:process.env.MUSEUM_URL || 'http://127.0.0.1:4173/',viewport:{width:1440,height:1000}},workers:2, webServer:process.env.MUSEUM_URL?undefined:{command:'npm run preview',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI}});

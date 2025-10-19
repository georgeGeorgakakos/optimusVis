const path = require("path");
module.exports = {
    uiPort: 1880,
    credentialSecret: "optimusdb-secret-key",

    // Serve static assets (CSS, images) from ./theme folder
    //
    httpStatic: path.join(__dirname, "themes"),


    // Login setup
    adminAuth: {
        type: "credentials",
        users: [
            {
                username: "admin",
                password: "$2b$08$INxDU1OTDgkuaF9K65NY..TXFUzQJQ0Q1kIPtnioezWRluczfNw0m",
                permissions: "*"
            },
            {
                username: "iccs",
                password: "$2b$08$INxDU1OTDgkuaF9K65NY..TXFUzQJQ0Q1kIPtnioezWRluczfNw0m",
                permissions: "*"
            }
        ]
    },


    ///// editorTheme: start
    editorTheme: {
        page: {
            title: "OptimusDB Visual Operator",
            favicon: "/icons/favicon.ico",       // Must be served via httpStatic
            css: "/login-theme.css"               // Custom login + UI theme CSS
        },
        header: {
            title: "OptimusDB Operations Engine",
            image: "/icons/swarmchestratelogo.png", // Logo in top-left
            url: "https://www.swarmchestrate.eu/"
        },
        theme: "custom",  // or "light", or "custom"

        login: {
            image: "/icons/swarmchestratelogin.png" // Login screen logo (256x256 recommended)
        },

        palette: {
            theme: [
                { category: "core", type: "inject", color: "#0f4c81" },
                { category: "core", type: "debug", color: "#4a90e2" }
            ]
        },

        baseTheme: {
            "page-background": "#04114a",
            "page-text": "#1a1a1a",
            "header-background": "#162D73",
            "header-text": "#ffffff",
            "sidebar-background": "#ffffff",
            "sidebar-text": "#000000",
            "tab-background": "#e0e0e0",
            "tab-text": "#333333",
            "tab-active-background": "#d0d0d0",
            "tab-active-text": "#000000",
            "red-ui-header": "#04114a"
        },
        menu: {
            //"menu-item-help": false,        // hides "Node-RED website" and version
            "menu-item-import": false,      // hides Import
            "menu-item-export": false,      // hides Export
            "menu-item-palette": false,     // hides Manage palette
            "menu-item-config": false,      // hides Configuration nodes
            "menu-item-settings": false,     // hides Settings
            "menu-item-help": {
                label: "About Swarmchestrate",
                url: "https://www.swarmchestrate.eu/"
            },
            "menu-item-node-red-version": false,
            "red-ui-user-profile": {
                image: "icons/imu_logo.png"
            },

        }

    }
    ///// editorTheme: stop

}
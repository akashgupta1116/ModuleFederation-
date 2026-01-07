const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require('path');
const {ModuleFederationPlugin} = require('webpack').container

module.exports = {
    // 1. Added './' to ensure it's treated as a relative path
    entry: "./src/index", 
    mode: "development",
    devServer: {
        static: path.join(__dirname, 'dist'),
        port: 3001,
    },
    output: {
        publicPath: "auto",
    },

    module: {
        rules: [
            {
                test: /\.jsx?$/,
                loader: "babel-loader",
                exclude: path.resolve(__dirname, "node_modules"),
                options: {
                    // 2. Added the '@' symbol for the correct preset name
                    presets: ['@babel/preset-react'], 
                },
            },
        ],
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "app1",
            remotes: {
                app2: "app2@http://localhost:3002/remoteEntry.js"
            },
            shared: {"react": {singleton: true}, "react-dom": {singleton: true}}
        }),
        new HtmlWebpackPlugin({
            template: 'public/index.html'
        }),
    ],
}
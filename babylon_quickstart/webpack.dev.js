const { merge } = require('webpack-merge');
const fs = require("fs");
const common = require('./webpack.common.js')
const path = require('path')
const appDirectory = fs.realpathSync(process.cwd());

module.exports = merge(common, {
    devServer: {
        host: "0.0.0.0",
        port: 8080, //port that we're using for local host (localhost:8080)
        static: path.resolve(appDirectory, "public"), //tells webpack to serve from the public folder
        hot: true,
        devMiddleware: {
          publicPath: "/",
        },
      },
    
      mode: "development", 
    
})
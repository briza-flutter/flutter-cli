const path = require("path");
const fs = require("fs");
const ejs = require("ejs");

const compile = (templateName, data) => {
  const templatePosition = `../templates/${templateName}`;
  const templatePath = path.resolve(__dirname, templatePosition);

  return new Promise((resolve, reject) => {
    ejs.renderFile(templatePath, { data }, {}, (err, result) => {
      if (err) {
        console.log(err);
        reject(err);
        return;
      }

      resolve(result);
    });
  });
};

// source/components/category/why
const createDirSync = (pathName) => {
  if (fs.existsSync(pathName)) {
    return true;
  } else {
    if (createDirSync(path.dirname(pathName))) {
      fs.mkdirSync(pathName);
      return true;
    }
  }
};
// 判断path是否存在, 如果不存在, 创建对应的文件夹

const writeToFile = async (path, content) => {
  if (fs.existsSync(path)) {
    return Promise.reject();
  } else {
    return fs.promises.writeFile(path, content);
  }
};

/**
 * 
 * @param {*} str 
 * @returns 
 * // 将驼峰命名法转换为蛇形命名法
// 例如：myPage -> my_page
 */
function convertToSnakeCase(str) {
  return str.replace(/([A-Z])/g, "_$1").toLowerCase();
}

/**
 * 
 * @param {*} str 
 * @returns   // 将驼峰命名法转换为帕斯卡命名法
 例如：myPage -> MyPage
  
 */
function convertToPascalCase(str) {
  return str.replace(/(^\w|_\w)/g, function (match) {
    return match.replace("_", "").toUpperCase();
  });
}
module.exports = {
  compile,
  writeToFile,
  createDirSync,
  convertToSnakeCase,
  convertToPascalCase,
};

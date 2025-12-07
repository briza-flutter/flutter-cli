const { compile, writeToFile, createDirSync, convertToSnakeCase, convertToPascalCase } = require("../utils/utils");
const path = require("path");

// 添加组件的action
const addComponentAction = async (name, inputDest) => {
  // 1.编译ejs模板 result

  const SnakeCasePath = convertToSnakeCase(name);
  const bindingPath = `${SnakeCasePath}_binding`;
  const storePath = `${SnakeCasePath}_store`;
  const viewPath = `${SnakeCasePath}_page`;
  const className = convertToPascalCase(name);
  const classNameBindding = `${className}Binding`;
  const classNameStore = `${className}Store`;
  const classNamePage = `${className}Page`;
  const routeArgumentName = `${className}RouteArgument`;
  const data = {
    classStoreDirPath: storePath,
    classbindingName: classNameBindding,
    classStoreName: classNameStore,
    classPageName: classNamePage,
    className: className,
    routeArgumentName:routeArgumentName,
    classBindingPath:bindingPath
  };
  const binding = await compile("get-binding.ejs", data);
  const controllor = await compile("get-controller.ejs", data);
  const page = await compile("get-view.ejs", data);
  const dest = path.join(inputDest, SnakeCasePath);
  // 2.写入文件的操作
  const bindingtargetPath = path.resolve(dest, `${bindingPath}.dart`);
  if (createDirSync(dest)) {
    try {
      await writeToFile(bindingtargetPath, binding);
      console.log(bindingtargetPath, "文件创建成功");
    } catch (error) {
      console.log("文件已存在");
    }
  }
  const storeTargetPath = path.resolve(dest, `${storePath}.dart`);
  if (createDirSync(dest)) {
    try {
      await writeToFile(storeTargetPath, controllor);
      console.log(storeTargetPath, "文件创建成功");
    } catch (error) {
      console.log("文件已存在");
    }
  }
  const viewTargetPath = path.resolve(dest, `${viewPath}.dart`);
  if (createDirSync(dest)) {
    try {
      await writeToFile(viewTargetPath, page);
      console.log(viewTargetPath, "文件创建成功");
    } catch (error) {
      console.log("文件已存在");
    }
  }
};

// 添加Riverpod组件的action
const addVmAction = async (name, inputDest) => {
  const SnakeCasePath = convertToSnakeCase(name);
  const vmPath = `${SnakeCasePath}_vm`;
  const pagePath = `${SnakeCasePath}_page`;
  const className = convertToPascalCase(name);
  const classStoreName = `${className}VmStore`;
  const classPageName = `${className}Page`;
  
  const data = {
    vmPath: vmPath,
    pagePath: pagePath,
    className: className,
    classStoreName: classStoreName,
    classPageName: classPageName
  };
  
  const vm = await compile("riverpod-vm.ejs", data);
  const page = await compile("riverpod-page.ejs", data);
  const dest = path.join(inputDest, SnakeCasePath);
  
  // 写入vm文件
  const vmTargetPath = path.resolve(dest, `${vmPath}.dart`);
  if (createDirSync(dest)) {
    try {
      await writeToFile(vmTargetPath, vm);
      console.log(vmTargetPath, "文件创建成功");
    } catch (error) {
      console.log("文件已存在");
    }
  }
  
  // 写入page文件
  const pageTargetPath = path.resolve(dest, `${pagePath}.dart`);
  if (createDirSync(dest)) {
    try {
      await writeToFile(pageTargetPath, page);
      console.log(pageTargetPath, "文件创建成功");
    } catch (error) {
      console.log("文件已存在");
    }
  }
};

module.exports = {
  addComponentAction,
  addVmAction,
};

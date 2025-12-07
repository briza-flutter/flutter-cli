const program = require("commander");
const { addComponentAction, addVmAction } = require("./actions");
const createCommands = () => {
  program
    .command("addGet <name>")
    .option("-d --dest <dest>")
    .description("添加Get三件套组件, 例如: myget addGet walletAction [-d lib/views]")
    .action((name, option) => {
      addComponentAction(name, option.dest || "lib/views");
    });
  
  program
    .command("addVm <name>")
    .option("-d --dest <dest>")
    .description("添加Riverpod组件(VM+Page), 例如: myget addVm userInfo [-d lib/views]")
    .action((name, option) => {
      addVmAction(name, option.dest || "lib/views");
    });
};
module.exports = {
  createCommands,
};

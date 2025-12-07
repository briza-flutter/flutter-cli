const program = require("commander");
const { addComponentAction } = require("./actions");
const createCommands = () => {
  program
    .command("addGet <name>")
    .option("-d --dest <dest>")
    .description("添加Get三件套组件, 例如: myget addGet walletAction [-d lib/views]")
    .action((name, option) => {
      addComponentAction(name, option.dest || "lib/views");
    });
};
module.exports = {
  createCommands,
};

import os from "os";
import chalk from "chalk";
import figlet from "figlet";
import { getRandomFact } from "./funFacts.js";

figlet("Node Info App", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(chalk.blue.bold(data));

  const userName = os.userInfo().username;
  const totalMemory = (os.totalmem() / (1024 ** 3)).toFixed(2);
  const platform = os.platform();

  console.log(chalk.green(`Hello, ${userName}!`));
  console.log(chalk.yellow(`You're using ${platform} with ${totalMemory} GB of RAM.`));
  console.log(chalk.magenta(`Fun Fact: ${getRandomFact()}`));
});

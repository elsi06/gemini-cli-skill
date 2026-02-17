import execa from 'execa';

async function run() {
  const args = process.argv.slice(2);
  try {
    const { stdout, stderr } = await execa('/usr/bin/gemini', args);
    if (stderr) {
      console.error(stderr);
    }
    console.log(stdout);
  } catch (error) {
    console.error(error);
  }
}

run();

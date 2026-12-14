'use strict';

const { homedir } = require('node:os');
const { join } = require('node:path');
const { createServer } = require('./server/http');
const { createProjectStore } = require('./server/project-store');

if (require.main === module) {
  try {
    const projects = createProjectStore(process.env.KOL_PROJECTS_FILE || join(homedir(), 'Library', 'Application Support', 'KOL Studio', 'projects.json'));
    const server = createServer(undefined, { shareOrigin: process.env.KOL_SHARE_ORIGIN, projects });
    const port = Number(process.env.PORT || 8765);
    server.listen(port, '127.0.0.1', () => console.log(`KOL 工作台：http://127.0.0.1:${port}`));
    server.on('error', () => {
      console.error('本地服务启动失败，请检查端口是否被占用。');
      process.exitCode = 1;
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { createServer };

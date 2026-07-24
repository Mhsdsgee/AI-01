import { simpleGit, SimpleGit } from 'simple-git';
import { writeFileSync } from 'fs';
import { join } from 'path';

let git: SimpleGit;

async function initGit() {
  if (!git) {
    git = simpleGit('/vercel/share/v0-project');
  }
  return git;
}

export async function POST(request: Request) {
  try {
    const { action, data } = await request.json();
    const gitInstance = await initGit();

    switch (action) {
      case 'commit': {
        const { message, files } = data;
        
        // Write files
        for (const [filePath, content] of Object.entries(files)) {
          const fullPath = join('/vercel/share/v0-project', filePath as string);
          writeFileSync(fullPath, content as string, 'utf-8');
        }

        // Stage and commit
        await gitInstance.add('.');
        const commitResult = await gitInstance.commit(message);
        
        return Response.json({
          success: true,
          commit: commitResult.commit,
          message: 'Changes committed successfully',
        });
      }

      case 'push': {
        const { remote = 'origin', branch = 'main' } = data;
        const pushResult = await gitInstance.push(remote, branch);
        
        return Response.json({
          success: true,
          message: 'Push successful',
          result: pushResult,
        });
      }

      case 'status': {
        const status = await gitInstance.status();
        
        return Response.json({
          success: true,
          status: {
            branch: status.current,
            modified: status.modified,
            created: status.created,
            deleted: status.deleted,
            staged: status.staged,
          },
        });
      }

      case 'log': {
        const { limit = 10 } = data;
        const log = await gitInstance.log({ maxCount: limit });
        
        return Response.json({
          success: true,
          commits: log.all.map(commit => ({
            hash: commit.hash,
            message: commit.message,
            author: commit.author_name,
            date: commit.date,
          })),
        });
      }

      case 'config': {
        const { name, email } = data;
        
        await gitInstance.addConfig('user.name', name);
        await gitInstance.addConfig('user.email', email);
        
        return Response.json({
          success: true,
          message: 'Git config updated',
        });
      }

      default:
        return Response.json(
          { error: 'Unknown action' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Git error:', error);
    return Response.json(
      { error: 'Git operation failed', details: String(error) },
      { status: 500 }
    );
  }
}

import { HookExtensionContext, RegisterFunctions } from "@directus/extensions";

import { NextFunction, Request, Response } from "express";

import getPhase from "../functions/get-phase";

export const addNonProdUI = async ({ embed, init }: RegisterFunctions, _: HookExtensionContext) => {
  const phase = getPhase();

  if (phase !== "production") {
    // Allow inline scripts for non-production phases
    init("middlewares.before", ({ app }) => {
      app.use(async (_: Request, res: Response, next: NextFunction) => {
        const headerName = "Content-Security-Policy";
        const header = res.getHeader(headerName) as string;
        res.setHeader(headerName, header.replace(/script-src ([^;]+)/, "script-src $1 'unsafe-inline'"));

        next();
      });
    });

    embed("body", () => {
      const color = "red";

      return `
<style>
#directus .public-view .subtitle { font-size:0; }
#directus .public-view .subtitle:before,
#directus .project-info .name-container:after {color: ${color}; content: '${phase} phase'; font-size: 1rem; text-transform: capitalize;}

.migrator-toolbar {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  position: fixed;
  border: 1px solid var(--theme--primary);
  border-bottom: 0;
  background: var(--theme--navigation--background);
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  padding: 4px 4px;
}
.migrator-toolbar button {
  padding: 2px 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 3px;
}
.migrator-toolbar button:hover {
  background: rgba(0,0,0,0.1);
}
.migrator-toolbar button + button {
  margin-left: 4px;
}
.migrator-toolbar button:active {
  padding: 3px 8px 1px 8px;
}

@keyframes successFlash {
  0% { background: rgba(0,200,0,0.2); }
  50% { background: rgba(0,200,0,0.2); }
  100% { background: transparent; }
}
.migrator-toolbar button.success {
  animation: successFlash 2s forwards;
}

</style>

<div class="migrator-toolbar">
  <button id="generateSnapshotBtn">Generate Snapshot</button>
</div>

<script>
(function () {
  const btn = document.getElementById('generateSnapshotBtn');

  console.log(btn);

  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Generating...';

    btn.successTimeout && clearTimeout(btn.successTimeout);

    fetch('/migrator-api/generate').then(async (res) => {
      if (res.ok) {
        btn.classList.add('success');
        btn.successTimeout = setTimeout(() => {
          btn.classList.remove('success');
        }, 2000);
      }
      else
      {
        alert('Error generating snapshot');
      }
    }).finally(() => {
      btn.disabled = false;
      btn.textContent = 'Generate Snapshot';
    });
  });
})();
</script>
`;
    });
  }
};

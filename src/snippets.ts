// The snippets of snippets/prismio.json. They are served from here rather than contributed in package.json because a
// contributed snippet is offered wherever its prefix matches: `s.de` listed `derive`, and `import st` listed `struct`.
import * as fs from "node:fs";
import * as vscode from "vscode";
import { snippetsApplyAt } from "./pure";

interface Snippet { readonly prefix: string; readonly body: string | string[]; readonly description?: string }

export function registerSnippets(context: vscode.ExtensionContext): vscode.Disposable {
  const file = context.asAbsolutePath("snippets/prismio.json");
  const snippets = Object.values(JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, Snippet>);
  return vscode.languages.registerCompletionItemProvider({ language: "prismio" }, {
    provideCompletionItems(document, position) {
      if (!snippetsApplyAt(document.lineAt(position.line).text.slice(0, position.character))) { return []; }
      return snippets.map((snippet) => {
        const body = [snippet.body].flat().join("\n");
        const item = new vscode.CompletionItem(snippet.prefix, vscode.CompletionItemKind.Snippet);
        item.insertText = new vscode.SnippetString(body);
        item.detail = snippet.description;
        item.documentation = new vscode.MarkdownString().appendCodeblock(body, "prismio");
        return item;
      });
    },
  });
}

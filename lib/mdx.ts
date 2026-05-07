import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_PATH = path.join(process.cwd(), "content/docs");

export function getDocBySlug(slug?: string[]) {
  const normalizedSlug = !slug || slug.length === 0 ? ["index"] : slug;
  const pathPart = normalizedSlug.join("/");
  
  let filePath = path.join(CONTENT_PATH, `${pathPart}.mdx`);
  
  if (!fs.existsSync(filePath)) {
    filePath = path.join(CONTENT_PATH, `${pathPart}.md`);
  }
  
  if (!fs.existsSync(filePath)) return null;
  
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  
  return { meta: data, content };
}

export function getAllDocSlugs() {
  const files = getAllFiles(CONTENT_PATH);
  return files.map(file => {
    const relativePath = path.relative(CONTENT_PATH, file);
    return relativePath.replace(/\.(md|mdx)$/, "").split("/");
  });
}

function getAllFiles(dirPath: string, arrayOfFiles: string[] = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
      arrayOfFiles = getAllFiles(path.join(dirPath, file), arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, file));
    }
  });

  return arrayOfFiles;
}

import { useState } from 'react'

export default function SideBar({ tree, currentPath }) {
  if (!tree || tree.length === 0) {
    console.log("Sidebar tree is empty or undefined.");
    return (
      <nav className="sidebar-nav"><p>Nothing here yet.</p></nav>
    );
  }

  return (
    <>
      <div className="sidebar-div">
        <nav class="sidebar-nav">
          <TreeList nodes={tree} currentPath={currentPath} />
        </nav>
      </div>
    </>
  );
}

function TreeList({ nodes, currentPath }) {
  return (
    <ul>
      {nodes.map((node) => {
        <li key={node.relativePath}>
          {node.isDirectory
            ? <DirectoryNode node={node} currentPath={currentPath} />
            : <PostNode node={node} isActive={node.relativePath === currentPath} />
          }
        </li>
      })}
    </ul>
  );
}

function recursiveBuildTree({ tree }) {
  let recursiveTree;
  for (const node of tree) {
    if (node.isDirectory) {
      let dirNode = <DirectoryNode node={node} subfiles={recursiveBuildTree(node.subfiles)} />
      recursiveTree += dirNode;
    } else {
      recursiveTree += <PostNode node={node} />
    }
  }
  return recursiveTree;
}

function PostNode({ node, isActive }) {
  return (
    <Link to={node.relativePath} className={isActive ? 'post-active' : 'post'}>
      {node.name}
    </Link>
  );
}

function DirectoryNode({ node, currentPath }) {
  const containsCurrent = currentPath?.startsWith(node.relativePath + '/');

  return (
    <details open={containsCurrent}>
      <summary className="directory">{node.name}</summary>
      <TreeList nodes={node.subfiles} currentPath={currentPath} />
    </details>
  );
}
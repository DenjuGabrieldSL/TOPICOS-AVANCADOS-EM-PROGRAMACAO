import { TreeNode } from "./TreeNode.js";

export class NumericBST {
  private root: TreeNode | null = null;

  insert(value: number): boolean {
    if (!Number.isFinite(value)) {
      return false;
    }

    if (this.root === null) {
      this.root = new TreeNode(value);
      return true;
    }

    let current: TreeNode = this.root;

    while (true) {
      if (value === current.value) {
        return false;
      }

      if (value < current.value) {
        if (current.left === null) {
          current.left = new TreeNode(value);
          return true;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new TreeNode(value);
          return true;
        }
        current = current.right;
      }
    }
  }

  inOrder(): number[] {
    const result: number[] = [];

    const visit = (node: TreeNode | null): void => {
      if (node === null) return;
      visit(node.left);
      result.push(node.value);
      visit(node.right);
    };

    visit(this.root);
    return result;
  }

  height(): number {
    const measure = (node: TreeNode | null): number => {
      if (node === null) return -1;
      return 1 + Math.max(measure(node.left), measure(node.right));
    };

    return measure(this.root);
  }

  has(value: number): boolean {
    let current = this.root;

    while (current !== null) {
      if (current.value === value) return true;
      current = value < current.value ? current.left : current.right;
    }

    return false;
  }
}

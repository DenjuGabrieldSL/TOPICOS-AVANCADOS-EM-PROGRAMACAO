import { NumericBSTNode } from "./NumericBSTNode";

export class NumericBST {
  private root: NumericBSTNode | null = null;

  insert(value: number): boolean {
    if (!this.root) {
      this.root = new NumericBSTNode(value);
      return true;
    }

    let current: NumericBSTNode | null = this.root;
    while (current) {
      if (value === current.value) {
        return false;
      }
      if (value < current.value) {
        if (!current.left) {
          current.left = new NumericBSTNode(value);
          return true;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new NumericBSTNode(value);
          return true;
        }
        current = current.right;
      }
    }

    return false;
  }

  contains(value: number): boolean {
    let current = this.root;
    while (current) {
      if (value === current.value) {
        return true;
      }
      current = value < current.value ? current.left : current.right;
    }
    return false;
  }

  inOrder(): number[] {
    const result: number[] = [];
    const traverse = (node: NumericBSTNode | null): void => {
      if (!node) return;
      traverse(node.left);
      result.push(node.value);
      traverse(node.right);
    };
    traverse(this.root);
    return result;
  }

  height(): number {
    const calcHeight = (node: NumericBSTNode | null): number => {
      if (!node) return -1;
      return 1 + Math.max(calcHeight(node.left), calcHeight(node.right));
    };
    return calcHeight(this.root);
  }
}

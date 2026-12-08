#include <iostream>
#include <vector>
using namespace std;

int binarySearchRow(const vector<int> &row, int target) {
    int low = 0, high = row.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (row[mid] == target) {
            return mid;
        } else if (row[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

// Each row is sorted on its own, but rows do NOT continue from each other
void findInMatrix(const vector<vector<int>> &mat, int target) {
    for (int i = 0; i < (int)mat.size(); i++) {
        int j = binarySearchRow(mat[i], target);
        if (j != -1) {
            cout << target << " found at [" << i << "][" << j << "]" << endl;
            return;
        }
    }
    cout << target << " not found" << endl;
}

int main() {
    vector<vector<int>> mat = {
        {5, 9, 14, 20},
        {1, 2, 3, 4},
        {8, 15, 16, 30}
    };
    findInMatrix(mat, 3);
    findInMatrix(mat, 16);
    findInMatrix(mat, 7);
    return 0;
}

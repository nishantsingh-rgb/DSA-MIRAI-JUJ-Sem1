#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9},
        {10, 11, 12}
    };
    int rows = mat.size();
    int cols = mat[0].size();

    // Row-wise traversal: outer loop on rows
    for (int i = 0; i < rows; i++) {
        int sum = 0;
        for (int j = 0; j < cols; j++) {
            sum += mat[i][j];
        }
        cout << "Row " << i << " sum = " << sum << endl;
    }

    // Column-wise traversal: outer loop on columns
    for (int j = 0; j < cols; j++) {
        int sum = 0;
        for (int i = 0; i < rows; i++) {
            sum += mat[i][j];                   // walk DOWN column j
        }
        cout << "Column " << j << " sum = " << sum << endl;
    }
    return 0;
}

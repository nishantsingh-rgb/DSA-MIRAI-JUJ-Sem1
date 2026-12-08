#include <iostream>
#include <vector>
using namespace std;

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {         // each row
        for (int j = 0; j < (int)mat[i].size(); j++) {  // each column in that row
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    // "Read" the matrix from a hardcoded initializer: 3 rows, 4 columns
    vector<vector<int>> mat = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    int rows = mat.size();
    int cols = mat[0].size();
    cout << "Rows = " << rows << ", Columns = " << cols << endl;
    printMatrix(mat);

    // Build a 2 x 3 matrix filled with 0, then set values by index
    vector<vector<int>> grid(2, vector<int>(3, 0));
    grid[0][1] = 5;
    grid[1][2] = 9;
    cout << "Grid after setting two cells:" << endl;
    printMatrix(grid);
    return 0;
}

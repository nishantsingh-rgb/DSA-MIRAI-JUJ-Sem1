#include <iostream>
#include <vector>
using namespace std;

void printWave(const vector<vector<int>> &mat) {
    int rows = mat.size();
    int cols = mat[0].size();
    for (int i = 0; i < rows; i++) {
        if (i % 2 == 0) {
            for (int j = 0; j < cols; j++) {        // even row: left to right
                cout << mat[i][j] << " ";
            }
        } else {
            for (int j = cols - 1; j >= 0; j--) {   // odd row: right to left
                cout << mat[i][j] << " ";
            }
        }
    }
    cout << endl;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    cout << "Wave order: ";
    printWave(mat);

    vector<vector<int>> small = {
        {1, 2},
        {3, 4},
        {5, 6},
        {7, 8}
    };
    cout << "Wave order: ";
    printWave(small);
    return 0;
}

#include <iostream>
#include <vector>
using namespace std;

bool searchMatrix(const vector<vector<int>> &matrix, int target) {
    int row = 0;
    int col = matrix[0].size() - 1;             // start at the TOP-RIGHT corner
    while (row < (int)matrix.size() && col >= 0) {
        int value = matrix[row][col];
        cout << "  at [" << row << "][" << col << "] = " << value << endl;
        if (value == target) {
            return true;
        } else if (value > target) {
            col--;                              // whole column below is bigger
        } else {
            row++;                              // whole row to the left is smaller
        }
    }
    return false;
}

int main() {
    vector<vector<int>> matrix = {
        {1, 4, 7, 11, 15},
        {2, 5, 8, 12, 19},
        {3, 6, 9, 16, 22},
        {10, 13, 14, 17, 24},
        {18, 21, 23, 26, 30}
    };
    cout << "Search 5:" << endl;
    cout << (searchMatrix(matrix, 5) ? "Found" : "Not found") << endl;
    cout << "Search 20:" << endl;
    cout << (searchMatrix(matrix, 20) ? "Found" : "Not found") << endl;
    return 0;
}

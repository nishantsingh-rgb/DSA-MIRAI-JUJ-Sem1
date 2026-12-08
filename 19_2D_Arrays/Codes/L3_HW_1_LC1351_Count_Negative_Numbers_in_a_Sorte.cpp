#include <iostream>
#include <vector>
using namespace std;

// Rows and columns are sorted in NON-INCREASING order
int countNegatives(const vector<vector<int>> &grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    int count = 0;
    int row = rows - 1, col = 0;                // start at the BOTTOM-LEFT corner
    while (row >= 0 && col < cols) {
        if (grid[row][col] < 0) {
            count += cols - col;                // this cell and everything to its right
            row--;                              // go up a row
        } else {
            col++;                              // still non-negative: go right
        }
    }
    return count;
}

int main() {
    vector<vector<int>> a = {
        {4, 3, 2, -1},
        {3, 2, 1, -1},
        {1, 1, -1, -2},
        {-1, -1, -2, -3}
    };
    cout << "Negatives = " << countNegatives(a) << endl;

    vector<vector<int>> b = {
        {3, 2},
        {1, 0}
    };
    cout << "Negatives = " << countNegatives(b) << endl;
    return 0;
}

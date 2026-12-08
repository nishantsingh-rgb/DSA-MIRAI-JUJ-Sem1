#include <iostream>
#include <vector>
using namespace std;

bool searchMatrix(const vector<vector<int>> &matrix, int target) {
    int rows = matrix.size();
    int cols = matrix[0].size();
    int low = 0, high = rows * cols - 1;        // treat it as one long sorted list
    while (low <= high) {
        int mid = low + (high - low) / 2;
        int value = matrix[mid / cols][mid % cols];   // index -> (row, col)
        cout << "  mid = " << mid << " -> [" << mid / cols << "][" << mid % cols
             << "] = " << value << endl;
        if (value == target) {
            return true;
        } else if (value < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return false;
}

int main() {
    vector<vector<int>> matrix = {
        {1, 3, 5, 7},
        {10, 11, 16, 20},
        {23, 30, 34, 60}
    };
    cout << "Search 3:" << endl;
    cout << (searchMatrix(matrix, 3) ? "Found" : "Not found") << endl;
    cout << "Search 13:" << endl;
    cout << (searchMatrix(matrix, 13) ? "Found" : "Not found") << endl;
    return 0;
}

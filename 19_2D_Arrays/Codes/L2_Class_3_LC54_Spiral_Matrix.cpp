#include <iostream>
#include <vector>
using namespace std;

vector<int> spiralOrder(const vector<vector<int>> &matrix) {
    vector<int> result;
    int top = 0, bottom = matrix.size() - 1;
    int left = 0, right = matrix[0].size() - 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) {           // top row, left to right
            result.push_back(matrix[top][j]);
        }
        top++;
        for (int i = top; i <= bottom; i++) {           // right column, downwards
            result.push_back(matrix[i][right]);
        }
        right--;
        if (top <= bottom) {                            // a row is still left
            for (int j = right; j >= left; j--) {       // bottom row, right to left
                result.push_back(matrix[bottom][j]);
            }
            bottom--;
        }
        if (left <= right) {                            // a column is still left
            for (int i = bottom; i >= top; i--) {       // left column, upwards
                result.push_back(matrix[i][left]);
            }
            left++;
        }
    }
    return result;
}

void printList(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<vector<int>> a = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "Spiral of 3 x 3: ";
    printList(spiralOrder(a));

    vector<vector<int>> b = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    cout << "Spiral of 3 x 4: ";
    printList(spiralOrder(b));
    return 0;
}

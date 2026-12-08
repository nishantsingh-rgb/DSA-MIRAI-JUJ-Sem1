#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> generateMatrix(int n) {
    vector<vector<int>> mat(n, vector<int>(n, 0));
    int top = 0, bottom = n - 1, left = 0, right = n - 1;
    int value = 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) {           // fill top row
            mat[top][j] = value++;
        }
        top++;
        for (int i = top; i <= bottom; i++) {           // fill right column
            mat[i][right] = value++;
        }
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--) {       // fill bottom row
                mat[bottom][j] = value++;
            }
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {       // fill left column
                mat[i][left] = value++;
            }
            left++;
        }
    }
    return mat;
}

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {
        for (int j = 0; j < (int)mat[i].size(); j++) {
            if (mat[i][j] < 10) {
                cout << " ";                            // keep columns lined up
            }
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    cout << "n = 3:" << endl;
    printMatrix(generateMatrix(3));
    cout << "n = 4:" << endl;
    printMatrix(generateMatrix(4));
    return 0;
}

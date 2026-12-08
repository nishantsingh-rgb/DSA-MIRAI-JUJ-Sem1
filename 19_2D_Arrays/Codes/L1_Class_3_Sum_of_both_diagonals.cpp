#include <iostream>
#include <vector>
using namespace std;

void diagonalSums(const vector<vector<int>> &mat) {
    int n = mat.size();
    int primary = 0, secondary = 0;
    for (int i = 0; i < n; i++) {
        primary += mat[i][i];                   // row == col
        secondary += mat[i][n - 1 - i];         // row + col == n - 1
    }
    cout << "Primary diagonal sum   = " << primary << endl;
    cout << "Secondary diagonal sum = " << secondary << endl;
    int total = primary + secondary;
    if (n % 2 == 1) {
        total -= mat[n / 2][n / 2];             // centre was counted twice
    }
    cout << "Both diagonals (centre once) = " << total << endl;
}

int main() {
    vector<vector<int>> a = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "3 x 3 matrix:" << endl;
    diagonalSums(a);

    vector<vector<int>> b = {
        {1, 1, 1, 1},
        {1, 1, 1, 1},
        {1, 1, 1, 1},
        {1, 1, 1, 1}
    };
    cout << "4 x 4 matrix of ones:" << endl;
    diagonalSums(b);
    return 0;
}

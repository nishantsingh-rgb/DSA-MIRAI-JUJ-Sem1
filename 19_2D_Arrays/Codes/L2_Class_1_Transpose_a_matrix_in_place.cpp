#include <iostream>
#include <vector>
using namespace std;

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {
        for (int j = 0; j < (int)mat[i].size(); j++) {
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

void transpose(vector<vector<int>> &mat) {
    int n = mat.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {       // only ABOVE the diagonal
            int temp = mat[i][j];
            mat[i][j] = mat[j][i];
            mat[j][i] = temp;
        }
    }
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "Before:" << endl;
    printMatrix(mat);
    transpose(mat);
    cout << "After transpose:" << endl;
    printMatrix(mat);

    vector<vector<int>> b = {
        {1, 2},
        {3, 4}
    };
    transpose(b);
    cout << "2 x 2 after transpose:" << endl;
    printMatrix(b);
    return 0;
}

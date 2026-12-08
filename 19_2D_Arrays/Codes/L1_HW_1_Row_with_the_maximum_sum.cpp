#include <iostream>
#include <vector>
using namespace std;

int rowWithMaxSum(const vector<vector<int>> &mat) {
    int bestRow = 0;
    int bestSum = 0;
    for (int i = 0; i < (int)mat.size(); i++) {
        int sum = 0;
        for (int j = 0; j < (int)mat[i].size(); j++) {
            sum += mat[i][j];
        }
        cout << "Row " << i << " sum = " << sum << endl;
        if (i == 0 || sum > bestSum) {          // first row starts the best
            bestSum = sum;
            bestRow = i;
        }
    }
    return bestRow;
}

int main() {
    vector<vector<int>> mat = {
        {3, -1, 4},
        {2, 7, 1},
        {-5, 9, 0},
        {6, 2, -3}
    };
    int r = rowWithMaxSum(mat);
    cout << "Row with maximum sum = " << r << endl;

    vector<vector<int>> neg = {
        {-4, -2},
        {-1, -3},
        {-6, -1}
    };
    r = rowWithMaxSum(neg);
    cout << "Row with maximum sum = " << r << endl;
    return 0;
}

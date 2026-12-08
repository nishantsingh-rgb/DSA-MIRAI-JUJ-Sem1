#include <iostream>
#include <vector>
using namespace std;

// Every row is sorted: all 0s first, then all 1s
int rowWithMax1s(const vector<vector<int>> &mat) {
    int rows = mat.size();
    int cols = mat[0].size();
    int answer = -1;
    int col = cols - 1;                         // start at the top-right corner
    for (int row = 0; row < rows; row++) {
        while (col >= 0 && mat[row][col] == 1) {
            col--;                              // move left past every 1
            answer = row;                       // this row has more 1s than before
        }
    }
    return answer;
}

int main() {
    vector<vector<int>> a = {
        {0, 1, 1, 1},
        {0, 0, 1, 1},
        {1, 1, 1, 1},
        {0, 0, 0, 0}
    };
    cout << "Row with max 1s = " << rowWithMax1s(a) << endl;

    vector<vector<int>> b = {
        {0, 0, 1},
        {0, 1, 1},
        {0, 1, 1}
    };
    cout << "Row with max 1s = " << rowWithMax1s(b) << " (first such row)" << endl;

    vector<vector<int>> c = {
        {0, 0},
        {0, 0}
    };
    cout << "Row with max 1s = " << rowWithMax1s(c) << " (no 1s at all)" << endl;
    return 0;
}

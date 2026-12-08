#include <iostream>
#include <vector>
using namespace std;

vector<int> sortedSquares(const vector<int> &nums) {
    int n = nums.size();
    vector<int> result(n);
    int left = 0, right = n - 1;
    for (int pos = n - 1; pos >= 0; pos--) {    // fill from the back
        int ls = nums[left] * nums[left];
        int rs = nums[right] * nums[right];
        if (ls > rs) {
            result[pos] = ls;                   // biggest square is at an end
            left++;
        } else {
            result[pos] = rs;
            right--;
        }
    }
    return result;
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {-4, -1, 0, 3, 10};
    vector<int> b = {-7, -3, 2, 3, 11};

    cout << "Squares of a: ";
    printVector(sortedSquares(a));
    cout << "Squares of b: ";
    printVector(sortedSquares(b));
    return 0;
}

#include <iostream>
#include <vector>
using namespace std;

void moveNegativesLeft(vector<int> &arr) {
    int left = 0, right = arr.size() - 1;
    while (left <= right) {
        if (arr[left] < 0) {
            left++;                     // already on the correct side
        } else if (arr[right] >= 0) {
            right--;                    // already on the correct side
        } else {
            int temp = arr[left];       // both are wrong: swap them
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {3, -1, 4, -5, -2, 6};
    vector<int> b = {-3, -7, 2, 8};
    vector<int> c = {5, 9, -4};

    moveNegativesLeft(a);
    cout << "a: ";
    printVector(a);
    moveNegativesLeft(b);
    cout << "b: ";
    printVector(b);
    moveNegativesLeft(c);
    cout << "c: ";
    printVector(c);
    return 0;
}

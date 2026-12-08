#include <iostream>
#include <vector>
using namespace std;

void reverseArray(vector<int> &arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {              // stop when they meet
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;                         // move both pointers inward
        right--;
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    vector<int> b = {10, 20, 30, 40};

    reverseArray(a);
    cout << "Reversed a: ";
    printVector(a);
    reverseArray(b);
    cout << "Reversed b: ";
    printVector(b);
    return 0;
}

#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseArray(vector<int> &arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        int temp = arr[left];           // swap the two ends
        arr[left] = arr[right];
        arr[right] = temp;
        left++;                         // move both indices inwards
        right--;
    }
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    vector<int> b = {10, 20, 30, 40};

    cout << "Before: ";
    printArray(a);
    reverseArray(a);
    cout << "After:  ";
    printArray(a);

    cout << "Before: ";
    printArray(b);
    reverseArray(b);
    cout << "After:  ";
    printArray(b);
    return 0;
}

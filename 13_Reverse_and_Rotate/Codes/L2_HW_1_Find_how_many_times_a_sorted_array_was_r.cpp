#include <iostream>
#include <vector>
using namespace std;

// A sorted array rotated right k times has its smallest value at index k.
int rotationCount(const vector<int> &arr) {
    int minIndex = 0;
    for (int i = 1; i < (int)arr.size(); i++) {
        if (arr[i] < arr[minIndex]) {
            minIndex = i;               // remember where the minimum sits
        }
    }
    return minIndex;
}

void show(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << "-> rotated " << rotationCount(arr) << " times" << endl;
}

int main() {
    show({15, 18, 2, 3, 6, 12});
    show({7, 9, 11, 12, 5});
    show({1, 2, 3, 4});
    return 0;
}

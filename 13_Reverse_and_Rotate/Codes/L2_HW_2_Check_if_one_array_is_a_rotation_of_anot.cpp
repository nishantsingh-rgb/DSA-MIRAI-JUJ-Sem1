#include <iostream>
#include <vector>
using namespace std;

// Try every shift s: is b[i] == a[(i + s) % n] for all i?
bool isRotation(const vector<int> &a, const vector<int> &b) {
    int n = a.size();
    if (n != (int)b.size()) {
        return false;
    }
    for (int s = 0; s < n; s++) {
        bool match = true;
        for (int i = 0; i < n; i++) {
            if (b[i] != a[(i + s) % n]) {   // % wraps the index around
                match = false;
                break;
            }
        }
        if (match) {
            cout << "  (matches with shift " << s << ")" << endl;
            return true;
        }
    }
    return false;
}

void test(const vector<int> &a, const vector<int> &b) {
    bool ans = isRotation(a, b);
    cout << "Is rotation: " << (ans ? "Yes" : "No") << endl;
}

int main() {
    test({1, 2, 3, 4, 5}, {3, 4, 5, 1, 2});
    test({1, 2, 3, 4, 5}, {3, 4, 1, 2, 5});
    test({4, 4, 7}, {7, 4, 4});
    return 0;
}

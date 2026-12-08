#include <iostream>
#include <string>
#include <vector>
using namespace std;

string longestCommonPrefix(const vector<string> &strs) {
    string first = strs[0];
    for (int i = 0; i < (int)first.size(); i++) {           // column by column
        for (int j = 1; j < (int)strs.size(); j++) {
            if (i >= (int)strs[j].size() || strs[j][i] != first[i]) {
                return first.substr(0, i);                  // mismatch or word ended
            }
        }
    }
    return first;                                           // whole first word matched
}

int main() {
    vector<string> a = {"flower", "flow", "flight"};
    vector<string> b = {"dog", "racecar", "car"};
    vector<string> c = {"interview", "internet", "interval"};
    cout << "{flower, flow, flight}          -> \"" << longestCommonPrefix(a) << "\"" << endl;
    cout << "{dog, racecar, car}             -> \"" << longestCommonPrefix(b) << "\"" << endl;
    cout << "{interview, internet, interval} -> \"" << longestCommonPrefix(c) << "\"" << endl;
    return 0;
}

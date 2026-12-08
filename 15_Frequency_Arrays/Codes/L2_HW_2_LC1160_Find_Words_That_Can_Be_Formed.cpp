#include <iostream>
#include <vector>
#include <string>
using namespace std;

bool canForm(const string &word, const vector<int> &charsCount) {
    int need[26] = {0};
    for (char c : word) {
        need[c - 'a']++;
    }
    for (int i = 0; i < 26; i++) {
        if (need[i] > charsCount[i]) {  // not enough of this letter
            return false;
        }
    }
    return true;
}

int countCharacters(const vector<string> &words, const string &chars) {
    vector<int> charsCount(26, 0);
    for (char c : chars) {
        charsCount[c - 'a']++;
    }
    int total = 0;
    for (string w : words) {
        if (canForm(w, charsCount)) {
            total += w.size();
        }
    }
    return total;
}

int main() {
    vector<string> words1 = {"cat", "bt", "hat", "tree"};
    vector<string> words2 = {"hello", "world", "leetcode"};

    cout << "chars \"atach\": " << countCharacters(words1, "atach") << endl;
    cout << "chars \"welldonehoneyr\": " << countCharacters(words2, "welldonehoneyr") << endl;
    return 0;
}

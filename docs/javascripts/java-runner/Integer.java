// Masque java.lang.Integer, voir java-runner.js.
//
// parseInt suit l'algorithme et les messages du JDK 25 : celui de TeaVM écrit
// "String contains digits out of radix 10" au lieu de "For input string".
final class Integer {
    public static final int MIN_VALUE = java.lang.Integer.MIN_VALUE;
    public static final int MAX_VALUE = java.lang.Integer.MAX_VALUE;

    private Integer() {
    }

    private static NumberFormatException forInputString(String s, int radix) {
        return new NumberFormatException("For input string: \"" + s + "\""
                + (radix == 10 ? "" : " under radix " + radix));
    }

    public static int parseInt(String s, int radix) {
        if (s == null) {
            throw new NumberFormatException("Cannot parse null string");
        }
        if (radix < Character.MIN_RADIX) {
            throw new NumberFormatException("radix " + radix + " less than Character.MIN_RADIX");
        }
        if (radix > Character.MAX_RADIX) {
            throw new NumberFormatException("radix " + radix + " greater than Character.MAX_RADIX");
        }
        int length = s.length();
        if (length == 0) {
            throw forInputString("", radix);
        }
        int i = 0;
        boolean negative = false;
        int limit = -java.lang.Integer.MAX_VALUE;
        char first = s.charAt(0);
        if (first < '0') {
            if (first == '-') {
                negative = true;
                limit = java.lang.Integer.MIN_VALUE;
            } else if (first != '+') {
                throw forInputString(s, radix);
            }
            if (length == 1) {
                throw forInputString(s, radix);
            }
            i = 1;
        }
        int multmin = limit / radix;
        int result = 0;
        while (i < length) {
            int digit = Character.digit(s.charAt(i), radix);
            i = i + 1;
            if (digit < 0 || result < multmin) {
                throw forInputString(s, radix);
            }
            result = result * radix;
            if (result < limit + digit) {
                throw forInputString(s, radix);
            }
            result = result - digit;
        }
        return negative ? result : -result;
    }

    public static int parseInt(CharSequence s, int beginIndex, int endIndex, int radix) {
        return parseInt(s.subSequence(beginIndex, endIndex).toString(), radix);
    }

    public static int parseInt(String s) {
        return parseInt(s, 10);
    }

    public static java.lang.Integer valueOf(String s) {
        return java.lang.Integer.valueOf(parseInt(s, 10));
    }

    public static java.lang.Integer valueOf(int i) {
        return java.lang.Integer.valueOf(i);
    }

    public static String toString(int i) {
        return java.lang.Integer.toString(i);
    }

    public static int compare(int x, int y) {
        return java.lang.Integer.compare(x, y);
    }

    public static int max(int a, int b) {
        return Math.max(a, b);
    }

    public static int min(int a, int b) {
        return Math.min(a, b);
    }

    public static int sum(int a, int b) {
        return a + b;
    }
}

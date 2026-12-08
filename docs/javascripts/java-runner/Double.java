// Masque java.lang.Double, voir java-runner.js.
//
// parseDouble accepte les mêmes textes que le JDK 25 et lance les mêmes
// messages. Celui de TeaVM lance une exception sans message.
final class Double {
    public static final double POSITIVE_INFINITY = java.lang.Double.POSITIVE_INFINITY;
    public static final double NEGATIVE_INFINITY = java.lang.Double.NEGATIVE_INFINITY;
    public static final double NaN = java.lang.Double.NaN;
    public static final double MAX_VALUE = java.lang.Double.MAX_VALUE;
    public static final double MIN_VALUE = java.lang.Double.MIN_VALUE;

    private Double() {
    }

    private static boolean isDigit(char c) {
        return c >= '0' && c <= '9';
    }

    public static double parseDouble(String s) {
        if (s == null) {
            throw new NullPointerException("Cannot invoke \"String.length()\" because \"in\" is null");
        }
        String t = s.trim();
        if (t.isEmpty()) {
            throw new NumberFormatException("empty String");
        }
        NumberFormatException invalid = new NumberFormatException("For input string: \"" + s + "\"");
        int length = t.length();
        int i = 0;
        boolean negative = false;
        if (t.charAt(0) == '+' || t.charAt(0) == '-') {
            negative = t.charAt(0) == '-';
            i = 1;
        }
        String rest = t.substring(i);
        if (rest.equals("NaN")) {
            return java.lang.Double.NaN;
        }
        if (rest.equals("Infinity")) {
            return negative ? java.lang.Double.NEGATIVE_INFINITY : java.lang.Double.POSITIVE_INFINITY;
        }
        if (rest.startsWith("0x") || rest.startsWith("0X")) {
            try {
                return java.lang.Double.parseDouble(t);
            } catch (NumberFormatException e) {
                throw invalid;
            }
        }
        // Partie entière et décimale : comme le JDK, un deuxième point dans
        // cette suite donne "multiple points"
        StringBuilder before = new StringBuilder();
        StringBuilder after = new StringBuilder();
        boolean point = false;
        while (i < length && (isDigit(t.charAt(i)) || t.charAt(i) == '.')) {
            if (t.charAt(i) == '.') {
                if (point) {
                    throw new NumberFormatException("multiple points");
                }
                point = true;
            } else if (point) {
                after.append(t.charAt(i));
            } else {
                before.append(t.charAt(i));
            }
            i = i + 1;
        }
        if (before.length() == 0 && after.length() == 0) {
            throw invalid;
        }
        String exponent = "";
        if (i < length && (t.charAt(i) == 'e' || t.charAt(i) == 'E')) {
            int start = i + 1;
            int j = start;
            if (j < length && (t.charAt(j) == '+' || t.charAt(j) == '-')) {
                j = j + 1;
            }
            int digits = j;
            while (j < length && isDigit(t.charAt(j))) {
                j = j + 1;
            }
            if (j == digits) {
                throw invalid;
            }
            exponent = "e" + t.substring(start, j);
            i = j;
        }
        if (i < length && "fFdD".indexOf(t.charAt(i)) >= 0) {
            i = i + 1;
        }
        if (i != length) {
            throw invalid;
        }
        // Une forme que TeaVM lit sans hésiter : 0.5, 5.0, 1.0e3
        String canonical = (negative ? "-" : "")
                + (before.length() == 0 ? "0" : before.toString()) + "."
                + (after.length() == 0 ? "0" : after.toString()) + exponent;
        return java.lang.Double.parseDouble(canonical);
    }

    public static java.lang.Double valueOf(String s) {
        return java.lang.Double.valueOf(parseDouble(s));
    }

    public static java.lang.Double valueOf(double d) {
        return java.lang.Double.valueOf(d);
    }

    public static String toString(double d) {
        return java.lang.Double.toString(d);
    }

    public static boolean isNaN(double v) {
        return v != v;
    }

    public static boolean isInfinite(double v) {
        return v == POSITIVE_INFINITY || v == NEGATIVE_INFINITY;
    }

    public static boolean isFinite(double d) {
        return Math.abs(d) <= MAX_VALUE;
    }

    public static int compare(double d1, double d2) {
        return java.lang.Double.compare(d1, d2);
    }

    public static double max(double a, double b) {
        return Math.max(a, b);
    }

    public static double min(double a, double b) {
        return Math.min(a, b);
    }

    public static double sum(double a, double b) {
        return a + b;
    }
}

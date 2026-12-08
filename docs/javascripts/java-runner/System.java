// Masque java.lang.System, voir java-runner.js.
//
// Seul changement : out et err sont des PrintStream dont printf et format
// suivent le JDK. Celui de TeaVM ne connaît ni %n, ni %f.
final class System {
    public static final PrintStream out = new PrintStream(java.lang.System.out);
    public static final PrintStream err = new PrintStream(java.lang.System.err);
    public static final java.io.InputStream in = java.lang.System.in;

    private System() {
    }

    public static long currentTimeMillis() {
        return java.lang.System.currentTimeMillis();
    }

    public static long nanoTime() {
        return java.lang.System.nanoTime();
    }

    public static String lineSeparator() {
        return "\n";
    }

    public static void arraycopy(Object src, int srcPos, Object dest, int destPos, int length) {
        java.lang.System.arraycopy(src, srcPos, dest, destPos, length);
    }

    public static int identityHashCode(Object x) {
        return java.lang.System.identityHashCode(x);
    }
}

// Le type de System.out et System.err, voir System.java.
//
// Mêmes méthodes print et println que java.io.PrintStream, confiées à la
// sortie de TeaVM. printf et format suivent le JDK, voir __ProgimFormat.java.
// La classe n'hérite pas de java.io.PrintStream : ses constructeurs tirent,
// dans TeaVM, du code que WebAssembly ne sait pas compiler.
final class PrintStream {
    private final java.io.PrintStream target;

    PrintStream(java.io.PrintStream target) {
        this.target = target;
    }

    public void print(boolean b) {
        target.print(b);
    }

    public void print(char c) {
        target.print(c);
    }

    public void print(int i) {
        target.print(i);
    }

    public void print(long l) {
        target.print(l);
    }

    public void print(float f) {
        target.print(f);
    }

    public void print(double d) {
        target.print(d);
    }

    public void print(char[] s) {
        target.print(s);
    }

    public void print(String s) {
        target.print(s);
    }

    public void print(Object obj) {
        target.print(obj);
    }

    public void println() {
        target.println();
    }

    public void println(boolean b) {
        target.println(b);
    }

    public void println(char c) {
        target.println(c);
    }

    public void println(int i) {
        target.println(i);
    }

    public void println(long l) {
        target.println(l);
    }

    public void println(float f) {
        target.println(f);
    }

    public void println(double d) {
        target.println(d);
    }

    public void println(char[] s) {
        target.println(s);
    }

    public void println(String s) {
        target.println(s);
    }

    public void println(Object obj) {
        target.println(obj);
    }

    public PrintStream printf(String format, Object... args) {
        return format(format, args);
    }

    public PrintStream format(String format, Object... args) {
        StringBuilder out = new StringBuilder();
        try {
            __ProgimFormat.apply(format, args, out);
        } finally {
            target.print(out.toString());
        }
        return this;
    }

    public void write(int b) {
        target.write(b);
    }

    public void flush() {
        target.flush();
    }

    public boolean checkError() {
        return target.checkError();
    }
}

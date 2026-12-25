"""Video 2 : une exception remonte les appels.

    manim -qh exceptions.py UneExceptionRemonteLesAppels
"""

from manim import (
    DOWN,
    LEFT,
    RIGHT,
    UP,
    Create,
    FadeIn,
    FadeOut,
    Line,
    Rectangle,
    Succession,
    VGroup,
)

from commun import (
    EXC,
    INK,
    MUTED,
    CodePanel,
    Console,
    NarratedScene,
    SequenceDiagram,
    mono,
    sans,
)
from sequence import NAMES, PROGRAM, XS, left_column

TRY_PROGRAM = """
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        try {
            double grade = readGrade("Note : ");
            System.out.println("Note acceptée : " + grade);
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note.");
        }
        System.out.println("Fin du programme");
    }
}
"""

# La trace obtenue avec le JDK 25, la tabulation affichee en quatre espaces
TRACE = """
Note : abc
Exception in thread "main" java.lang.NumberFormatException: For input string: "abc"
    at java.base/jdk.internal.math.FloatingDecimal.check(FloatingDecimal.java:2324)
    at java.base/jdk.internal.math.FloatingDecimal.readJavaFormatString(FloatingDecimal.java:1928)
    at java.base/jdk.internal.math.FloatingDecimal.parseDouble(FloatingDecimal.java:110)
    at java.base/java.lang.Double.parseDouble(Double.java:971)
    at Main.readGrade(Main.java:3)
    at Main.main(Main.java:7)
"""


def underline(panel, number, start, end, label, color):
    """Souligne des caracteres d'une ligne et ecrit ce qu'ils sont dessous."""
    x1, x2 = panel.span(number, start, end)
    y = panel.rows[number - 1][1].get_bottom()[1] - 0.08
    line = Line([x1, y, 0], [x2, y, 0], color=color, stroke_width=4)
    text = sans(label, size=22, color=color).next_to(line, DOWN, buff=0.1)
    return VGroup(line, text)


class UneExceptionRemonteLesAppels(NarratedScene):
    VIDEO = "exceptions"

    def construct(self):
        title = self.title_card("Une exception remonte les appels", "ProgIM1 - Séance 10")
        self.say("b01", FadeIn(title))
        self.play(FadeOut(title), run_time=0.5)

        # Le meme programme, la personne tape abc
        code = CodePanel(PROGRAM)
        console = Console(width=code.panel.width, lines=3, size=12, line_height=0.27)
        left_column(code, console)
        d = SequenceDiagram(NAMES, XS)
        self.say("b02", FadeIn(code), FadeIn(console), FadeIn(d))
        c1 = d.call("Java", "main", "main(args)")
        self.play(Create(c1), code.animate.focus(6), run_time=0.7)
        c2 = d.call("main", "readGrade", 'readGrade("Note : ")')
        self.play(Create(c2), code.animate.focus(7), run_time=0.7)
        typed = console.next_line("Note : abc")
        c3 = d.call("readGrade", "Double.parseDouble", 'parseDouble("abc")')
        self.play(FadeIn(typed), Create(c3), code.animate.focus(3), run_time=0.7)

        born = d.note("Double.parseDouble", "lance une exception", color=EXC)
        self.say("b03", FadeIn(born))

        e1 = d.exception("Double.parseDouble", "readGrade")
        self.say("b04", Create(e1))

        e2 = d.exception("readGrade", "main")
        self.say("b05", Create(e2), code.animate.focus(7))
        self.say("b06", code.animate.focus(8).fade_lines(8))
        self.play(code.animate.focus(), run_time=0.3)

        e3 = d.exception("main", "Java")
        stop = sans("arrête le programme", size=18, color=EXC)
        stop.next_to([d.x["Java"], d.y + 0.25, 0], RIGHT, buff=0.1)
        self.say("b07", Create(e3))
        self.play(FadeIn(stop), run_time=0.4)
        self.wait(0.6)

        # La trace, en pleine largeur, telle que la console l'affiche
        scene_one = VGroup(code, console, typed, d, c1, c2, c3, born, e1, e2, e3, stop)
        self.play(FadeOut(scene_one), run_time=0.6)
        trace = CodePanel(TRACE, size=15, line_height=0.42, numbered=False,
                          color=[INK] + [EXC] * 7)
        trace.move_to([0, 1.1, 0])
        heading = sans("Console", size=22, color=MUTED)
        heading.next_to(trace, UP, buff=0.12).align_to(trace, LEFT)
        kind = underline(trace, 2, 27, 58, "le type", EXC)
        message = underline(trace, 2, 60, 83, "le message", EXC)
        self.say("b08", FadeIn(trace), FadeIn(heading))
        self.play(Create(kind[0]), FadeIn(kind[1]), run_time=0.6)
        self.play(Create(message[0]), FadeIn(message[1]), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(kind), FadeOut(message), run_time=0.4)

        self.say("b09", trace.animate.fade_lines(3, 4, 5, 6))
        self.say("b10", trace.animate.focus(7, 8))
        self.play(FadeOut(trace), FadeOut(heading), run_time=0.6)

        # Le meme appel, entoure d'un try
        code = CodePanel(TRY_PROGRAM, size=11.5)
        console = Console(width=code.panel.width, lines=3, size=12, line_height=0.27)
        left_column(code, console)
        console.shift(0.1 * UP)
        d = SequenceDiagram(NAMES, XS)
        self.say("b11", FadeIn(code), FadeIn(console), FadeIn(d),
                 code.animate.focus(7, 10, 11, 12))

        c1 = d.call("Java", "main", "main(args)")
        d.y -= 0.5  # place pour l'etiquette du cadre try
        top = d.y + 0.72
        c2 = d.call("main", "readGrade", 'readGrade("Note : ")')
        c3 = d.call("readGrade", "Double.parseDouble", 'parseDouble("abc")')
        born = d.note("Double.parseDouble", "lance une exception", color=EXC)
        e1 = d.exception("Double.parseDouble", "readGrade")
        e2 = d.exception("readGrade", "main")
        bottom = d.y + 0.05
        frame = Rectangle(
            width=(d.x["Double.parseDouble"] + 1.15) - (d.x["main"] - 0.45),
            height=top - bottom,
            fill_color="#EEF1F4",
            fill_opacity=1,
            stroke_color=MUTED,
            stroke_width=1.5,
        )
        frame.move_to([((d.x["Double.parseDouble"] + 1.15) + (d.x["main"] - 0.45)) / 2,
                       (top + bottom) / 2, 0])
        frame_label = mono("try, catch (NumberFormatException e)", size=13, color=INK)
        frame_label.next_to(frame.get_corner(UP + LEFT), DOWN + RIGHT, buff=0.08)
        typed = console.next_line("Note : abc")
        self.play(Create(c1), code.animate.focus(6), run_time=0.6)
        self.play(FadeIn(frame), FadeIn(frame_label), code.animate.focus(7), run_time=0.6)
        self.play(Create(c2), code.animate.focus(8), run_time=0.6)
        self.play(FadeIn(typed), Create(c3), code.animate.focus(3), run_time=0.6)

        self.say("b12", Succession(FadeIn(born), Create(e1), Create(e2)),
                 code.animate.focus(8), run_time=3)

        caught = sans("rattrapée", size=18, color=INK)
        caught.next_to(e2[0], DOWN, buff=0.08)
        printed = console.next_line("Ce n'est pas une note.")
        self.say("b13", FadeIn(caught), code.animate.focus(10, 11))
        self.play(FadeIn(printed), run_time=0.4)

        d.y = bottom - 0.45
        v = d.value("main", "Java", "fin du programme")
        end = console.next_line("Fin du programme")
        self.say("b14", code.animate.focus(13), FadeIn(end), Create(v))
        self.wait(0.5)

        scene_two = VGroup(code, console, typed, printed, end, d, c1, c2, c3, born,
                           e1, e2, frame, frame_label, caught, v)
        self.play(FadeOut(scene_two), run_time=0.6)
        first = sans("Une exception remonte les appels,", size=36)
        second = sans("jusqu'au premier catch qui la nomme.", size=36)
        third = sans("Sans catch, Java arrête le programme.", size=36, color=EXC)
        summary = VGroup(first, second, third).arrange(DOWN, buff=0.3).move_to([0, 0.7, 0])
        self.say("b15", FadeIn(VGroup(first, second)), run_time=1.0)
        self.play(FadeIn(third), run_time=0.5)
        self.wait(1.0)
        self.play(FadeOut(summary), run_time=0.5)

        pause = sans("Mettez sur pause", size=44, weight="BOLD")
        question = sans("Avec ce programme, la personne tape 4.5.", size=32)
        question2 = sans("Qu'affiche la console ?", size=32)
        group = VGroup(pause, question, question2).arrange(DOWN, buff=0.35)
        group.move_to([0, 0.6, 0])
        self.say("b16", FadeIn(group))
        self.wait(1.5)

;; SPDX-License-Identifier: Apache-2.0
;; tidy.lsp: the TIDY command moves every object off layer 0 onto the office layer for its type, sets its colour
;; to ByLayer and snaps text to the nearest office text height (CadCraft examples).
;; Load it and type TIDY; in a script, from the MCP server's script_run or the command line, call (c:tidy).

(setq *tidy-layers*   ; object type -> (layer colour)
  '(("LWPOLYLINE" "A-WALL" 7) ("LINE" "A-DOOR" 1) ("ARC" "A-DOOR" 1) ("CIRCLE" "A-FURN" 3) ("TEXT" "A-ANNO" 5)))

(setq *tidy-heights* '(180.0 250.0 350.0))

(defun tidy-height (h / best)
  (foreach x *tidy-heights* (if (or (not best) (< (abs (- x h)) (abs (- best h)))) (setq best x)))
  best)

(defun tidy-layer (name color)
  (if (not (tblsearch "LAYER" name))
    (entmake (list '(0 . "LAYER") '(100 . "AcDbSymbolTableRecord") '(100 . "AcDbLayerTableRecord")
                   (cons 2 name) '(70 . 0) (cons 62 color))))
  name)

(defun c:tidy ( / e ed rule moved )
  (setq e (entnext) moved 0)
  (while e
    (setq ed (entget e))
    (if (and (= (cdr (assoc 8 ed)) "0")
             (setq rule (cdr (assoc (cdr (assoc 0 ed)) *tidy-layers*))))
      (progn
        (setq ed (subst (cons 8 (tidy-layer (car rule) (cadr rule))) (assoc 8 ed) ed))
        (if (assoc 62 ed) (setq ed (subst '(62 . 256) (assoc 62 ed) ed)))
        (if (= (cdr (assoc 0 ed)) "TEXT") (setq ed (subst (cons 40 (tidy-height (cdr (assoc 40 ed)))) (assoc 40 ed) ed)))
        (entmod ed)
        (setq moved (1+ moved))))
    (setq e (entnext e)))
  (princ (strcat "\nTIDY: " (itoa moved) " object(s) moved off layer 0, colours set to ByLayer, text heights snapped."))
  (princ))

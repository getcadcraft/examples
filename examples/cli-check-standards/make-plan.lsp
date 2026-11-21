;; SPDX-License-Identifier: Apache-2.0
;; make-plan.lsp: draws plan.dxf, the small kitchen plan the recipes use (CadCraft examples).
;; Everything is on layer 0 and some objects carry their own colour, so an office standards check has something to find.

(defun pline (pts)
  (entmake (append (list '(0 . "LWPOLYLINE") '(100 . "AcDbEntity") '(8 . "0") '(100 . "AcDbPolyline")
                         (cons 90 (length pts)) '(70 . 1))
                   (mapcar '(lambda (p) (cons 10 p)) pts))))
(defun box (x1 y1 x2 y2) (pline (list (list x1 y1) (list x2 y1) (list x2 y2) (list x1 y2))))

;; walls: outside face and inside face
(pline '((0 0) (6000 0) (6000 4000) (0 4000)))
(pline '((200 200) (5800 200) (5800 3800) (200 3800)))
;; the door: a leaf and its swing
(entmake '((0 . "LINE") (8 . "0") (10 1000.0 200.0 0.0) (11 1000.0 1100.0 0.0)))
(entmake '((0 . "ARC") (8 . "0") (10 1000.0 200.0 0.0) (40 . 900.0) (50 . 0.0) (51 . 1.5707963267949)))
;; worktop along the north wall and an island
(box 200 3200 5800 3800)
(box 2200 1600 3800 2400)
;; four stools round the island, in red (their own colour, not the layer's)
(foreach p '((2600 1350) (3400 1350) (2600 2650) (3400 2650))
  (entmake (list '(0 . "CIRCLE") '(8 . "0") '(62 . 1) (cons 10 (append p '(0.0))) '(40 . 180.0))))
;; the room name
(entmake '((0 . "TEXT") (8 . "0") (10 2450.0 650.0 0.0) (40 . 280.0) (1 . "KITCHEN")))
(princ)

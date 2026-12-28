; SPDX-License-Identifier: Apache-2.0
; FLANGE: a round flange with a bore and a ring of bolt holes, on its own layer, hatched, with its net area.
; It drives -LAYER, CIRCLE, -ARRAY, -HATCH and AREA the way a script does. Change the four numbers below.

(defun c:flange ( / ro rb rh pcd n plate bore first part)
  (setq ro 60.0      ; outer radius
        rb 20.0      ; bore radius
        rh 6.0       ; bolt hole radius
        pcd 45.0     ; radius of the bolt circle
        n 6)         ; number of bolt holes
  (command "-LAYER" "M" "FLANGE" "C" "5" "" "")
  (command "CIRCLE" "0,0" ro)
  (setq plate (entlast))
  (command "CIRCLE" "0,0" rb)
  (setq bore (entlast))
  (command "CIRCLE" (list pcd 0.0) rh)
  (setq first (entlast))
  (command "-ARRAY" first "" "P" "0,0" n 360 "Y")
  ; the plate and every hole, for the hatch
  (setq part (ssget "_X" '((0 . "CIRCLE") (8 . "FLANGE"))))
  (command "-LAYER" "M" "FLANGE-HATCH" "C" "8" "" "")
  (command "-HATCH" "P" "ANSI31" 1 0 "S" part "" "")
  ; net area: add the plate, then take the holes off
  (command "AREA" "A" "O" plate "" "S" "O")
  (foreach i (holes plate) (command i))
  (command "" "")
  (princ (strcat "\nFlange: " (itoa n) " bolt holes, net area " (rtos (getvar "AREA") 2 2)))
  (command "ZOOM" "E")
  (princ))

; every circle on FLANGE except the plate itself
(defun holes (plate / ss i out e)
  (setq ss (ssget "_X" '((0 . "CIRCLE") (8 . "FLANGE"))) i 0 out nil)
  (while (< i (sslength ss))
    (setq e (ssname ss i) i (1+ i))
    (if (not (equal e plate)) (setq out (cons e out))))
  out)

(princ "\nType FLANGE to draw the flange.")
(princ)

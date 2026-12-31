import pathlib
p = pathlib.Path('prompt 12-23.txt')
msg = '''-combine your next customer above emerlads case study put last on the home page above the form drop "our promise" from it  , and "customers are asking" above that 

-your brand made together goes above three brand advantage  

-first is ancient greek art, then creative marketing , then three brands, then conept to customer , then ai numbers , then its emeralds below that then its the form'''
p.write_text(p.read_text(encoding='utf-8').rstrip() + '\n\n---\n' + msg + '\n\nDone (1223e): home order is now Greek art, creative marketing, three brands, concept to customer, AI numbers, "Your next customer" + Emeralds case study (one section, no "Our promise"), form. Globe stops follow the new order. Followed the full order list, so three brands stays above "Your brand, made together"; asked the owner to confirm.\n', encoding='utf-8')

Zarządzanie projektem Wdrożeniowym
Dorian Kręciewski
gdx167459@student.gdansk.merito.pl
76591
ININ6_FD

Calendar PWA - Dokumentacja Projektu
1. OPIS PROJEKTU
1.1 Nazwa Projektu
Calendar PWA - Progressive Web Application będąca klonem Google Calendar
1.2 Cel Biznesowy
Stworzenie lekkiej, dostępnej offline aplikacji kalendarza, która:
•	Działa na urządzeniach mobilnych Android bez konieczności instalacji ze sklepu
•	Umożliwia zarządzanie wydarzeniami bez potrzeby połączenia z internetem
•	Oferuje prostą alternatywę dla Google Calendar dla użytkowników ceniących prywatność
•	Nie wymaga tworzenia konta ani logowania
1.3 Grupa Docelowa
•	Użytkownicy mobilni (Android, iOS)
•	Osoby ceniące prywatność danych (dane przechowywane lokalnie)
•	Studenci planujący zajęcia
•	Freelancerzy zarządzający terminami
•	Osoby potrzebujące prostego narzędzia do planowania bez zbędnych funkcji

2. WYMAGANIA BIZNESOWE
2.1 Wymagania Funkcjonalne
RF-001: Przeglądanie kalendarza
Priorytet: Wysoki
Opis: System musi umożliwiać przeglądanie kalendarza w widoku miesięcznym
Kryteria akceptacji:
•	Wyświetlanie aktualnego miesiąca przy starcie aplikacji
•	Nawigacja do poprzedniego/następnego miesiąca
•	Przycisk "Dzisiaj" powracający do aktualnego miesiąca
•	Wyróżnienie aktualnej daty
•	Wyświetlanie polskich nazw miesięcy i dni tygodnia
RF-002: Dodawanie wydarzeń
Priorytet: Wysoki
Opis: Użytkownik może dodawać nowe wydarzenia do kalendarza
Kryteria akceptacji:
•	Formularz dostępny po kliknięciu przycisku "+"
•	Wymagane pole: tytuł wydarzenia
•	Opcjonalne pola: godzina rozpoczęcia, godzina zakończenia, lokalizacja, opis
•	Wybór koloru wydarzenia (5 opcji)
•	Walidacja: wydarzenie bez tytułu nie może zostać zapisane
•	Automatyczne przypisanie wydarzenia do wybranego dnia
RF-003: Przeglądanie szczegółów wydarzeń
Priorytet: Wysoki
Opis: Użytkownik może przeglądać szczegóły zapisanych wydarzeń
Kryteria akceptacji:
•	Kliknięcie w wydarzenie otwiera modal ze szczegółami
•	Wyświetlanie: tytuł, godziny, lokalizacja (jeśli podana), opis (jeśli podany)
•	Kodowanie kolorystyczne nagłówka zgodne z kolorem wydarzenia
RF-004: Usuwanie wydarzeń
Priorytet: Średni
Opis: Użytkownik może usuwać wydarzenia z kalendarza
Kryteria akceptacji:
•	Przycisk "Usuń" w widoku szczegółów wydarzenia
•	Natychmiastowe usunięcie bez potwierdzenia
•	Automatyczne zamknięcie modala po usunięciu
RF-005: Filtrowanie wydarzeń według dnia
Priorytet: Średni
Opis: System wyświetla wydarzenia dla wybranego dnia
Kryteria akceptacji:
•	Kliknięcie w dzień pokazuje listę wydarzeń tego dnia
•	Sekcja na dole ekranu z wydarzeniami wybranego dnia
•	Komunikat "Brak wydarzeń" gdy dzień jest pusty
•	Maksymalnie 2 wydarzenia widoczne w siatce kalendarza + licznik dodatkowych
RF-006: Persystencja danych
Priorytet: Wysoki
Opis: Wydarzenia są zapisywane lokalnie i dostępne po ponownym otwarciu aplikacji
Kryteria akceptacji:
•	Automatyczny zapis przy każdej zmianie
•	Dane dostępne po odświeżeniu strony
•	Dane dostępne po zamknięciu i ponownym otwarciu aplikacji
2.2 Wymagania Niefunkcjonalne
RNF-001: Wydajność
•	Aplikacja musi się załadować w < 3 sekundy
•	Nawigacja między miesiącami < 200ms
•	Dodawanie/usuwanie wydarzenia < 100ms
RNF-002: Użyteczność
•	Responsywny interfejs dopasowujący się do rozmiaru ekranu
•	Intuicyjny UX nie wymagający instrukcji
•	Zgodność z wytycznymi Material Design
•	Dostępność (accessibility) - kontrast kolorów WCAG AA
RNF-003: Kompatybilność
•	Wsparcie dla Chrome 90+, Firefox 88+, Safari 14+
•	Działanie na Android 8.0+
•	Działanie na iOS 12+
•	Instalowalna jako PWA
RNF-004: Bezpieczeństwo
•	Dane przechowywane tylko lokalnie (localStorage)
•	Brak wysyłania danych do serwerów zewnętrznych
•	Brak wymagania logowania/rejestracji
RNF-005: Skalowalność
•	Obsługa do 1000 wydarzeń bez degradacji wydajności
•	Limit 5MB danych (localStorage)
3. ARCHITEKTURA SYSTEMU
3.1 Architektura Ogólna - Przegląd
Aplikacja Calendar PWA została zbudowana w oparciu o trzywarstwową architekturę, która dzieli system na logiczne sekcje odpowiedzialne za różne aspekty działania aplikacji. Każda warstwa komunikuje się tylko z warstwami bezpośrednio sąsiadującymi, co zapewnia czytelność kodu i łatwość konserwacji.
WARSTWA 1: Warstwa Prezentacji (Presentation Layer)
Jest to najwyższa warstwa aplikacji, którą użytkownik widzi i z którą bezpośrednio wchodzi w interakcję. Odpowiada ona wyłącznie za wyświetlanie interfejsu użytkownika.
Technologie użyte w tej warstwie:
•	React Components - budują strukturę interfejsu użytkownika
•	Tailwind CSS - odpowiada za wygląd wizualny (kolory, odstępy, layouty)
•	Lucide React - dostarcza ikony SVG
Co znajduje się w tej warstwie: Warstwa prezentacji składa się z dwóch głównych obszarów wizualnych:
1.	Siatka Kalendarza (Calendar Grid) - wyświetla dni miesiąca w formie siatki 7x6, pokazuje wydarzenia w poszczególnych dniach, reaguje na kliknięcia użytkownika
2.	Modale (Event Modals) - formularze i okna dialogowe do dodawania i przeglądania wydarzeń, otwierają się jako nakładki na główny widok
Ta warstwa NIE zawiera żadnej logiki biznesowej - tylko wyświetla dane otrzymane z niższych warstw i przekazuje akcje użytkownika do warstwy logiki.
Komunikacja: Warstwa prezentacji komunikuje się z warstwą logiki biznesowej poprzez:
•	Odbieranie danych do wyświetlenia (props, state)
•	Wysyłanie akcji użytkownika (onClick handlers, onChange handlers)
WARSTWA 2: Warstwa Logiki Biznesowej (Business Logic Layer)
Jest to środkowa warstwa, która stanowi "mózg" aplikacji. Przetwarza wszystkie akcje użytkownika i decyduje co powinno się stać w systemie.
Technologie użyte w tej warstwie:
•	React Hooks (useState, useEffect) - zarządzanie stanem aplikacji
•	Pure JavaScript Functions - funkcje pomocnicze i obliczenia
Główne odpowiedzialności tej warstwy:
1.	Zarządzanie stanem aplikacji - przechowuje w pamięci wszystkie aktualne dane: 
•	currentDate - który miesiąc jest aktualnie wyświetlany
•	selectedDate - który dzień użytkownik wybrał
•	events - tablica wszystkich wydarzeń w kalendarzu
•	showEventModal - czy modal dodawania wydarzenia jest otwarty
•	newEvent - dane z formularza nowego wydarzenia
2.	Obsługa zdarzeń użytkownika (Event Handlers) - funkcje reagujące na akcje użytkownika: 
•	addEvent() - dodaje nowe wydarzenie do listy
•	deleteEvent() - usuwa wydarzenie
•	setCurrentDate() - zmienia wyświetlany miesiąc
•	setSelectedDate() - zmienia wybrany dzień
3.	Formatowanie i obliczenia - funkcje pomocnicze: 
•	getDaysInMonth() - oblicza ile dni ma dany miesiąc i jak powinny być ułożone w siatce
•	formatDate() - konwertuje obiekty Date do formatu YYYY-MM-DD
•	getEventsForDate() - filtruje wydarzenia dla konkretnego dnia
4.	Walidacja danych - sprawdza czy dane wprowadzone przez użytkownika są poprawne: 
•	Czy tytuł wydarzenia nie jest pusty
•	Czy godzina zakończenia nie jest wcześniejsza niż rozpoczęcia (potencjalnie)


WARSTWA 3: Warstwa Persystencji Danych (Data Persistence Layer)
Jest to najniższa warstwa, odpowiedzialna za trwałe przechowywanie danych. Zapewnia, że wydarzenia nie znikają po odświeżeniu strony lub zamknięciu aplikacji.
Technologia użyta w tej warstwie:
•	localStorage API - natywne API przeglądarki do przechowywania danych
•	JSON.stringify / JSON.parse - konwersja obiektów JavaScript do formatu tekstowego i z powrotem
Główne odpowiedzialności tej warstwy:
Zapis danych (saveEvents): 
•	Otrzymuje tablicę wydarzeń z warstwy logiki
•	Konwertuje ją do formatu JSON (tekst)
•	Zapisuje w localStorage pod kluczem 'calendar-events'
1.	Odczyt danych (loadEvents): 
•	Pobiera zapisany tekst JSON z localStorage
•	Konwertuje go z powrotem do tablicy JavaScript
•	Zwraca dane do warstwy logiki
2.	Serializacja: 
•	JSON.stringify przekształca obiekty JavaScript w tekst (bo localStorage przechowuje tylko stringi)
•	JSON.parse przekształca tekst z powrotem w obiekty JavaScript
 
Architektura Frontendowa - Szczegóły
Wzorzec Architektury: Single Page Application (SPA)
Aplikacja Calendar PWA to Single Page Application, co oznacza, że:
•	Cała aplikacja działa w ramach jednej strony HTML
•	Nie ma przeładowywania strony przy nawigacji
•	Wszystkie zmiany widoku odbywają się poprzez manipulację DOM w JavaScript
•	Szybsze działanie - brak oczekiwania na ładowanie nowych stron z serwera
Framework: React 18 z Hooks
Używamy React 18, który wprowadza nowoczesny sposób budowania komponentów przy użyciu Hooks zamiast starych klas.
Dlaczego React?
•	Komponentowa architektura - aplikacja składa się z małych, wielokrotnego użytku części
•	Virtual DOM - React efektywnie aktualizuje tylko te części interfejsu, które się zmieniły
•	Reaktywność - interfejs automatycznie aktualizuje się gdy zmienią się dane
Routing: Brak
Aplikacja NIE używa routingu (np. React Router), ponieważ:
•	Jest to pojedyncza strona bez podstron
•	Wszystkie widoki (kalendarz, modale) są częścią jednego komponentu
•	Nie ma potrzeby URL-i typu /calendar, /events/123, etc.
•	Upraszcza to architekturę i zmniejsza rozmiar aplikacji
 
4. BAZA DANYCH
4.1 Model Danych
Typ bazy: localStorage (NoSQL, key-value store w przeglądarce)
Schemat danych:
 
4.5 Ograniczenia localStorage
Aspekt	Wartość
Maksymalna pojemność	5-10 MB
Typ danych	String only
Synchroniczność	Synchroniczne I/O
Współdzielenie	Tylko w ramach origin
Trwałość	Do czyszczenia cache przeglądarki
Bezpieczeństwo	Brak szyfrowania

 
5. USE CASES (PRZYPADKI UŻYCIA)
UC-001: Przeglądanie kalendarza
Aktor: Użytkownik
Warunek wstępny: Aplikacja została otwarta
Warunek końcowy: Użytkownik widzi kalendarz z wydarzeniami
Główny scenariusz:
1.	System wyświetla aktualny miesiąc
2.	System podświetla dzisiejszą datę
3.	System wyświetla wydarzenia w odpowiednich dniach (max 2 + licznik)
4.	Użytkownik klika na strzałkę w prawo
5.	System przechodzi do następnego miesiąca
6.	Użytkownik klika "Dzisiaj"
7.	System wraca do aktualnego miesiąca
Scenariusze alternatywne:
•	4a. Użytkownik klika strzałkę w lewo → System przechodzi do poprzedniego miesiąca

UC-002: Dodawanie wydarzenia
Aktor: Użytkownik
Warunek wstępny: Aplikacja wyświetla kalendarz
Warunek końcowy: Wydarzenie zostało zapisane w kalendarzu
Główny scenariusz:
1.	Użytkownik klika na dzień w kalendarzu (wybór daty)
2.	Użytkownik klika przycisk "+" (dodaj wydarzenie)
3.	System otwiera modal z formularzem
4.	Użytkownik wpisuje tytuł: "Spotkanie z Anną"
5.	Użytkownik ustawia godziny: 14:00 - 15:30
6.	Użytkownik dodaje lokalizację: "Kawiarnia Central"
7.	Użytkownik wybiera kolor: niebieski
8.	Użytkownik klika "Zapisz"
9.	System waliduje formularz (tytuł wypełniony)
10.	System tworzy wydarzenie z ID opartym na timestamp
11.	System zapisuje wydarzenie do localStorage
12.	System zamyka modal
13.	System wyświetla wydarzenie w kalendarzu
Scenariusze alternatywne:
•	9a. Tytuł jest pusty → System blokuje przycisk "Zapisz"
•	8a. Użytkownik klika "Anuluj" → System zamyka modal bez zapisywania

UC-003: Przeglądanie szczegółów wydarzenia
Aktor: Użytkownik
Warunek wstępny: W kalendarzu znajduje się co najmniej jedno wydarzenie
Warunek końcowy: Użytkownik widzi szczegóły wydarzenia
Główny scenariusz:
1.	Użytkownik klika na wydarzenie w siatce kalendarza
2.	System otwiera modal ze szczegółami
3.	System wyświetla: 
o	Tytuł wydarzenia
o	Godziny (start - koniec)
o	Lokalizację (jeśli podana)
o	Opis (jeśli podany)
4.	Użytkownik czyta informacje
5.	Użytkownik klika "Zamknij" lub X
6.	System zamyka modal
Scenariusze alternatywne:
•	1a. Użytkownik klika wydarzenie z listy pod kalendarzem → jak w głównym scenariuszu
UC-004: Usuwanie wydarzenia
Aktor: Użytkownik
Warunek wstępny: Modal ze szczegółami wydarzenia jest otwarty
Warunek końcowy: Wydarzenie zostało usunięte z kalendarza
Główny scenariusz:
1.	Użytkownik klika przycisk "Usuń" w modalu szczegółów
2.	System usuwa wydarzenie z listy
3.	System aktualizuje localStorage
4.	System zamyka modal
5.	System odświeża widok kalendarza (wydarzenie znika)

UC-005: Przeglądanie wydarzeń konkretnego dnia
Aktor: Użytkownik
Warunek wstępny: Aplikacja wyświetla kalendarz
Warunek końcowy: Użytkownik widzi listę wydarzeń dla wybranego dnia
Główny scenariusz:
1.	Użytkownik klika na dzień w kalendarzu (np. 25 stycznia)
2.	System podświetla wybrany dzień (niebieskie tło)
3.	System wyświetla sekcję na dole ekranu
4.	System pokazuje nazwę dnia: "sobota, 25 stycznia"
5.	System wyświetla listę wydarzeń tego dnia
6.	Użytkownik widzi karty wydarzeń z: 
o	Kolorowym paskiem
o	Tytułem
o	Godzinami
o	Lokalizacją (jeśli podana)
Scenariusze alternatywne:
•	5a. Brak wydarzeń w danym dniu → System wyświetla "Brak wydarzeń"


UC-006: Instalacja aplikacji jako PWA (Android)
Aktor: Użytkownik mobilny
Warunek wstępny: Aplikacja otwarta w Chrome na Androidzie
Warunek końcowy: Aplikacja zainstalowana na ekranie głównym
Główny scenariusz:
1.	Użytkownik otwiera aplikację w Chrome
2.	Chrome wyświetla banner "Dodaj do ekranu głównego"
3.	Użytkownik klika "Dodaj"
4.	System pokazuje potwierdzenie
5.	Użytkownik klika "Dodaj" ponownie
6.	System tworzy ikonę na ekranie głównym
7.	Użytkownik może uruchomić aplikację jak natywną
8.	Aplikacja otwiera się w pełnym ekranie (bez paska przeglądarki)

 


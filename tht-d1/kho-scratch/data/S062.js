makeLesson("S062", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chữ",
        0
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "send",
        "Đọc"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đọc"
      ],
      [
        "set",
        "Chữ",
        1
      ],
      [
        "say",
        "Tin"
      ],
      [
        "wait",
        0.5
      ],
      [
        "set",
        "Chữ",
        2
      ],
      [
        "say",
        "Tin học"
      ]
    ]
  ],
  "vars": [
    "Chữ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        5
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chữ",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chữ": 2,
    "say": "Tin học",
    "x": -40,
    "startX": -40
  },
  "hint": "Thiếu một chữ:Đổi Chữ cuối từ 2 thành 1.",
  "positions": [
    [
      -40,
      10
    ],
    [
      50,
      20
    ],
    [
      0,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    65
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Sách để mở. Cú đọc “Tin” trước, rồi “Tin học” sau nửa giây, từ trái sang phải. Bấm Bạn nhỏ khi chưa mở sách không làm chữ xuất hiện. Cờ xanh đóng sách.",
    "call": "Cú đọc tựa khi đủ chữ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "waitVar": {
              "Chữ": 1
            }
          },
          {
            "waitVar": {
              "Chữ": 2
            }
          }
        ],
        "expect": {
          "Chữ": 2,
          "say": "Tin học",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Chữ": 0,
          "say": "",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "waitVar": {
              "Chữ": 2
            }
          }
        ],
        "expect": {
          "Chữ": 2,
          "say": "Tin học",
          "x": -40,
          "startX": -40
        }
      }
    ]
  }
});

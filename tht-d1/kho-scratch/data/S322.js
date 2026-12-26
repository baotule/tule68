makeLesson("S322", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mới",
        [
          "-",
          [
            "×",
            120,
            [
              "random",
              1,
              2
            ]
          ],
          180
        ]
      ],
      [
        "set",
        "Đúng",
        "?"
      ],
      [
        "go",
        [
          "-",
          0,
          [
            "var",
            "Mới"
          ]
        ],
        30
      ],
      [
        "show"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "wait",
        1
      ],
      [
        "hide"
      ],
      [
        "wait",
        0.6
      ],
      [
        "go",
        [
          "var",
          "Mới"
        ],
        30
      ],
      [
        "show"
      ]
    ],
    [
      2,
      [
        "start"
      ],
      [
        "wait",
        1
      ],
      [
        "hide"
      ],
      [
        "wait",
        0.6
      ],
      [
        "show"
      ],
      [
        "effect",
        "GHOST",
        55
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Đúng",
        [
          "=",
          [
            "var",
            "Mới"
          ],
          -60
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Đúng",
        [
          "=",
          [
            "var",
            "Mới"
          ],
          60
        ]
      ]
    ]
  ],
  "vars": [
    "Mới",
    "Đúng"
  ],
  "lists": {},
  "hiddenVars": [
    "Mới"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Mới"
        ],
        60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đúng": true,
    "thirdX": -60,
    "flowerCount": 2,
    "oldGhost": 55
  },
  "hint": "Đảo đáp án:Ong phải xét bên trái, không phải bên phải.",
  "positions": [
    [
      -130,
      -75
    ],
    [
      130,
      -75
    ],
    [
      -60,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    48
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
    "guide": "Nhìn bông đã nở ở trái hoặc phải. Sau khoảng che cảnh, cả hai bông hiện, bông cũ mờ hơn; bông mới nằm ở phía còn lại. Bấm Ong nếu mới bên trái, Bướm nếu mới bên phải. Bảng Đúng hiện true (đúng) hoặc false (sai). Cờ xanh đổi ngẫu nhiên vị trí.",
    "call": "Hoa cũ mờ đi để lộ đáp án",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "flagUntil": {
              "var": "Mới",
              "value": -60
            }
          },
          {
            "delay": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đúng": true,
          "thirdX": -60,
          "flowerCount": 2,
          "oldGhost": 55
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "flagUntil": {
              "var": "Mới",
              "value": 60
            }
          },
          {
            "delay": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đúng": false,
          "thirdX": 60,
          "flowerCount": 2,
          "oldGhost": 55
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "flagUntil": {
              "var": "Mới",
              "value": 60
            }
          },
          {
            "delay": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đúng": true,
          "thirdX": 60,
          "flowerCount": 2,
          "oldGhost": 55
        }
      }
    ]
  }
});

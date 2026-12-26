makeLesson("S237", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "j",
        1
      ],
      [
        "set",
        "Ngủ",
        "22:30"
      ],
      [
        "set",
        "Thức",
        "06:15"
      ],
      [
        "set",
        "Phút",
        0
      ],
      [
        "set",
        "Qua đêm",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "i",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "i"
            ],
            3
          ]
        ]
      ],
      [
        "set",
        "Ngủ",
        [
          "item",
          [
            "var",
            "i"
          ],
          "TênN"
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
        "j",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "j"
            ],
            3
          ]
        ]
      ],
      [
        "set",
        "Thức",
        [
          "item",
          [
            "var",
            "j"
          ],
          "TênT"
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "item",
          [
            "var",
            "i"
          ],
          "GiờN"
        ]
      ],
      [
        "set",
        "B",
        [
          "item",
          [
            "var",
            "j"
          ],
          "GiờT"
        ]
      ],
      [
        "set",
        "Phút",
        [
          "-",
          [
            "var",
            "B"
          ],
          [
            "var",
            "A"
          ]
        ]
      ],
      [
        "set",
        "Qua đêm",
        0
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Phút"
          ],
          0
        ],
        [
          [
            "add",
            "Phút",
            1440
          ],
          [
            "set",
            "Qua đêm",
            1
          ],
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ],
      [
        "send",
        "Kết"
      ]
    ],
    [
      2,
      [
        "receive",
        "Kết"
      ],
      [
        "set",
        "Giờ",
        [
          "math",
          "floor",
          [
            "/",
            [
              "var",
              "Phút"
            ],
            60
          ]
        ]
      ],
      [
        "set",
        "Lẻ",
        [
          "mod",
          [
            "var",
            "Phút"
          ],
          60
        ]
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            [
              "var",
              "Giờ"
            ],
            " giờ "
          ],
          [
            "join",
            [
              "var",
              "Lẻ"
            ],
            " phút"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ngủ",
    "Thức",
    "Phút",
    "Qua đêm",
    "i",
    "j",
    "A",
    "B",
    "Giờ",
    "Lẻ"
  ],
  "lists": {
    "GiờN": [
      1350,
      1425,
      360
    ],
    "GiờT": [
      375,
      450,
      1380
    ],
    "TênN": [
      "22:30",
      "23:45",
      "06:00"
    ],
    "TênT": [
      "06:15",
      "07:30",
      "23:00"
    ]
  },
  "hiddenVars": [
    "i",
    "j",
    "A",
    "B",
    "Giờ",
    "Lẻ"
  ],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Phút",
        60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ngủ": "22:30",
    "Thức": "06:15",
    "Phút": 465,
    "Qua đêm": 1,
    "fourthWear": 2
  },
  "hint": "Đổi mốc:Thêm giờ ngủ 21:15 và giờ thức 05:45.",
  "positions": [
    [
      -125,
      20
    ],
    [
      125,
      20
    ],
    [
      160,
      -110
    ],
    [
      0,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    32,
    26,
    62
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ chọn giờ ngủ 22:30,23:45,06:00; bấm Bạn nhỏ chọn giờ thức 06:15,07:30,23:00. Bấm Cửa trăng để tính số phút ngủ. Nếu giờ thức sớm hơn giờ ngủ, thêm 1440 phút và đếm một lần qua đêm; nếu không thì lấy hiệu trực tiếp.",
    "call": "Hiện tổng phút ngủ và số lần qua đêm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Ngủ": "22:30",
          "Thức": "06:15",
          "Phút": 465,
          "Qua đêm": 1,
          "fourthWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Ngủ": "23:45",
          "Thức": "07:30",
          "Phút": 465,
          "Qua đêm": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Ngủ": "06:00",
          "Thức": "06:15",
          "Phút": 15,
          "Qua đêm": 0,
          "fourthWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Ngủ": "22:30",
          "Thức": "23:00",
          "Phút": 30,
          "Qua đêm": 0
        }
      }
    ]
  },
  "printCompact": true
});

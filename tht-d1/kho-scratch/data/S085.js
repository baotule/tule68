makeLesson("S085", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Còn",
        6
      ],
      [
        "set",
        "Mầm",
        0
      ],
      [
        "set",
        "HoaN",
        0
      ],
      [
        "set",
        "Khát",
        2
      ],
      [
        "set",
        "Báo",
        "Chia nước"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "size",
        30
      ],
      [
        "wear",
        "Một"
      ],
      [
        "send",
        "Đặt lại"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Còn"
          ],
          0
        ],
        [
          [
            "add",
            "Mầm",
            1
          ],
          [
            "add",
            "Còn",
            -1
          ],
          [
            "send",
            "Mầm"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Còn"
          ],
          0
        ],
        [
          [
            "add",
            "HoaN",
            1
          ],
          [
            "add",
            "Còn",
            -1
          ],
          [
            "send",
            "Hoa"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Mầm"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Mầm"
          ],
          3
        ],
        [
          [
            "size",
            30
          ]
        ],
        [
          [
            "size",
            58
          ],
          [
            "wear",
            "Hai"
          ]
        ]
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      3,
      [
        "receive",
        "Hoa"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "HoaN"
          ],
          2
        ],
        [
          [
            "wear",
            "Một"
          ]
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "size",
            65
          ]
        ]
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      1,
      [
        "receive",
        "Kiểm"
      ],
      [
        "set",
        "Khát",
        0
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Mầm"
          ],
          3
        ],
        [
          [
            "add",
            "Khát",
            1
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "HoaN"
          ],
          2
        ],
        [
          [
            "add",
            "Khát",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Còn"
          ],
          0
        ],
        [
          [
            "set",
            "Báo",
            [
              "join",
              "Luống khát: ",
              [
                "var",
                "Khát"
              ]
            ]
          ],
          [
            "say",
            [
              "var",
              "Báo"
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            [
              "join",
              "Còn ",
              [
                "var",
                "Còn"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Giọt"
      ]
    ],
    [
      2,
      [
        "receive",
        "Giọt"
      ],
      [
        "size",
        [
          "+",
          20,
          [
            "×",
            8,
            [
              "var",
              "Còn"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Còn"
          ],
          0
        ],
        [
          [
            "hide"
          ]
        ],
        [
          [
            "show"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Đặt lại"
      ],
      [
        "show"
      ],
      [
        "size",
        70
      ]
    ],
    [
      3,
      [
        "receive",
        "Đặt lại"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "size",
        45
      ]
    ]
  ],
  "vars": [
    "Còn",
    "Mầm",
    "HoaN",
    "Khát",
    "Báo",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Mầm"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Còn": 0,
    "Mầm": 3,
    "HoaN": 3,
    "Khát": 0,
    "size": 58,
    "fourthWear": 2,
    "Báo": "Luống khát: 0",
    "thirdVisible": 0
  },
  "hint": "Tối ưu nước:Chia 5 giọt để cả hai luống hết khát.",
  "positions": [
    [
      -100,
      -65
    ],
    [
      150,
      90
    ],
    [
      0,
      100
    ],
    [
      85,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    34,
    27,
    70,
    45
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Vườn có 6 giọt. Bấm Mầm cây hoặc Hoa để phân một giọt vào luống tương ứng. Mỗi giọt chỉ tính một lần, Mầm cần 3, Hoa cần 2. Ong kiểm đếm: khi hết nước, báo số luống còn khát. Bấm thêm không được trừ âm. Cờ xanh cấp lại.",
    "call": "Vườn còn luống nào khát sẽ lên tiếng",
    "alt": 4,
    "gestures": [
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
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Còn": 0,
          "Mầm": 3,
          "HoaN": 3,
          "Khát": 0,
          "size": 58,
          "fourthWear": 2,
          "Báo": "Luống khát: 0",
          "thirdVisible": 0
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
            "actor": 0
          },
          {
            "actor": 0
          },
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
          "Còn": 0,
          "Mầm": 6,
          "HoaN": 0,
          "Khát": 1,
          "Báo": "Luống khát: 1",
          "fourthWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Còn": 0,
          "Mầm": 0,
          "HoaN": 6,
          "Khát": 1,
          "Báo": "Luống khát: 1",
          "size": 30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Còn": 4,
          "Mầm": 1,
          "HoaN": 1,
          "Khát": 2,
          "thirdVisible": 1
        }
      }
    ]
  },
  "printCompact": true
});

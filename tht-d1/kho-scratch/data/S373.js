makeLesson("S373", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trái",
        6
      ],
      [
        "set",
        "Phải",
        2
      ],
      [
        "set",
        "Cân",
        0
      ],
      [
        "wear",
        "Một"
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
            "Trái"
          ],
          0
        ],
        [
          [
            "add",
            "Trái",
            -1
          ],
          [
            "add",
            "Phải",
            1
          ],
          [
            "send",
            "Kiểm"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Phải"
          ],
          0
        ],
        [
          [
            "add",
            "Phải",
            -1
          ],
          [
            "add",
            "Trái",
            1
          ],
          [
            "send",
            "Kiểm"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Kiểm"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Trái"
          ],
          [
            "var",
            "Phải"
          ]
        ],
        [
          [
            "set",
            "Cân",
            1
          ],
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "set",
            "Cân",
            0
          ],
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trái",
    "Phải",
    "Cân"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Phải",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trái": 4,
    "Phải": 4,
    "Cân": 1,
    "thirdWear": 2
  },
  "hint": "Tổng 10:Đổi số ban đầu.",
  "positions": [
    [
      -130,
      0
    ],
    [
      130,
      0
    ],
    [
      0,
      -100
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    32,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Hai hồ có 6 và 2 giọt. Bấm Ếch chuyển 1 giọt từ trái sang phải, bấm Cá chuyển ngược lại. Không rút khi hồ rỗng. Khi hai hồ có cùng số giọt, biến Cân bằng 1 và biểu tượng Giọt nước nở; lệch thì khép.",
    "call": "Hai hồ ngang nhau thì mở suối mới",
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
          }
        ],
        "expect": {
          "Trái": 4,
          "Phải": 4,
          "Cân": 1,
          "thirdWear": 2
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
            "actor": 1
          }
        ],
        "expect": {
          "Trái": 5,
          "Phải": 3,
          "Cân": 0,
          "thirdWear": 1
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
            "actor": 1
          }
        ],
        "expect": {
          "Trái": 8,
          "Phải": 0,
          "Cân": 0,
          "thirdWear": 1
        }
      }
    ]
  }
});

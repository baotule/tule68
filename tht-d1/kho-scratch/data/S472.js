makeLesson("S472", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        8
      ],
      [
        "set",
        "B",
        3
      ],
      [
        "set",
        "QuảNặng",
        2
      ],
      [
        "set",
        "Mới",
        5
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        75
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "QuảNặng",
        [
          "+",
          2,
          [
            "mod",
            [
              "var",
              "QuảNặng"
            ],
            6
          ]
        ]
      ],
      [
        "go",
        0,
        75
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          8,
          [
            "var",
            "QuảNặng"
          ]
        ]
      ],
      [
        "set",
        "B",
        [
          "+",
          3,
          [
            "var",
            "QuảNặng"
          ]
        ]
      ],
      [
        "set",
        "Mới",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ]
        ]
      ],
      [
        "send",
        "Cân"
      ]
    ],
    [
      2,
      [
        "receive",
        "Cân"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Mới"
          ],
          5
        ],
        [
          [
            "go",
            120,
            5
          ]
        ],
        [
          [
            "go",
            -65,
            5
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "QuảNặng",
    "A",
    "B",
    "Mới"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Mới"
        ],
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "QuảNặng": 2,
    "A": 6,
    "B": 5,
    "Mới": 1,
    "thirdX": 120
  },
  "hint": "Chọn ngược:Đổi < thành >.",
  "positions": [
    [
      -65,
      -25
    ],
    [
      165,
      -45
    ],
    [
      0,
      75
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
  ],
  "layers": [
    2,
    1,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Hai giỏ đang nặng 8 và 3. Bấm Quả để đổi khối lượng 2/4/6; bấm Giỏ sao thử chuyển. A/B hiện số cân thử. Quả dịch qua bên Bạn nhỏ chỉ khi độ lệch mới nhỏ hơn 5. Nếu không, quả trở lại giỏ cũ. Bấm cờ xanh thử lại.",
    "call": "Chỉ quả nên chuyển cùng độ lệch mới",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "QuảNặng": 2,
          "A": 6,
          "B": 5,
          "Mới": 1,
          "thirdX": 120
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "QuảNặng": 4,
          "A": 4,
          "B": 7,
          "Mới": 3,
          "thirdX": 120
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "QuảNặng": 6,
          "A": 2,
          "B": 9,
          "Mới": 7,
          "thirdX": -65
        }
      }
    ]
  }
});

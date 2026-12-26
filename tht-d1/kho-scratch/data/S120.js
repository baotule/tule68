makeLesson("S120", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ô im",
        1
      ],
      [
        "set",
        "Ô",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Ô im",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Ô im"
            ],
            4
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
        "set",
        "Chọn",
        [
          "var",
          "Ô im"
        ]
      ],
      [
        "set",
        "Ô",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        4,
        [
          [
            "add",
            "Ô",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Ô"
              ],
              [
                "var",
                "Chọn"
              ]
            ],
            [
              [
                "push",
                "—",
                "Dãy"
              ],
              [
                "say",
                ""
              ]
            ],
            [
              [
                "push",
                "■",
                "Dãy"
              ],
              [
                "say",
                "Sáng"
              ]
            ]
          ],
          [
            "wait",
            0.6
          ]
        ]
      ],
      [
        "say",
        "Xong"
      ]
    ]
  ],
  "vars": [
    "Ô im",
    "Ô",
    "Chọn"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        2,
        5,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Ô"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ô im": 2,
    "Ô": 4,
    "list": "■,—,■,■",
    "say": "Xong"
  },
  "hint": "Thêm ô:Đổi bốn ô thành năm, vẫn giữ thời lượng mỗi ô.",
  "positions": [
    [
      -135,
      -10
    ],
    [
      135,
      -15
    ]
  ],
  "upright": true,
  "sizes": [
    38,
    35
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Nốt nhạc để đổi ô trống 1..4. Bấm Bạn nhỏ phát bốn tín hiệu hình đều nhau, mỗi ô dài 0,6 giây; ô im vẫn chờ đủ 0,6 giây, không hiện dấu sáng. Dãy ghi dấu ô theo thứ tự. Không cần loa.",
    "call": "Bạn gõ lại sau khoảng trống",
    "alt": 4,
    "gestures": [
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
            "delay": 3
          }
        ],
        "expect": {
          "Ô im": 2,
          "Ô": 4,
          "list": "■,—,■,■",
          "say": "Xong"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Ô im": 1,
          "Ô": 4,
          "list": "—,■,■,■"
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
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Ô im": 4,
          "Ô": 4,
          "list": "■,■,■,—"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Ô im": 2,
          "Ô": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      180,
      8,
      125,
      155
    ]
  }
});
